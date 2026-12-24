import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { apiUrl } from "../config/api";
import {
  DEFAULT_PORTFOLIO,
  mergePortfolio,
} from "../data/portfolioData";

const PortfolioContext = createContext(null);

function applyThemeToDocument(theme, branding) {
  const root = document.documentElement;
  if (theme) {
    root.style.setProperty("--bg-primary", theme.primaryBg || "#000000");
    root.style.setProperty("--bg-page", theme.pageBg || "#0b0b0b");
    root.style.setProperty("--bg-surface", theme.surfaceBg || "#1a1a1a");
    root.style.setProperty("--accent-primary", theme.accentPrimary || "#9ad872");
    root.style.setProperty(
      "--accent-secondary",
      theme.accentSecondary || "#8a2be2"
    );
    root.style.setProperty("--accent-blue", theme.accentBlue || "#0000ff");
    root.style.setProperty("--marquee-bg", theme.marqueeBg || "#ffffff");
    root.style.setProperty(
      "--marquee-text",
      theme.marqueeTextColor || "#000000"
    );
    root.style.setProperty("--text-primary", theme.textPrimary || "#ffffff");
    root.style.setProperty(
      "--text-secondary",
      theme.textSecondary || "#cccccc"
    );
    root.style.setProperty("--font-display", theme.displayFont || "font3");
    root.style.setProperty("--font-heading", theme.headingFont || "font2");
    root.style.setProperty("--font-body", theme.bodyFont || "font5");
    root.style.setProperty("--font-script", theme.scriptFont || "font4");
    root.style.setProperty("--font-signature", theme.signatureFont || "font8");
    root.style.setProperty(
      "--font-footer-script",
      theme.footerScriptFont || "font9"
    );
  }
  if (branding?.pageTitle) {
    document.title = branding.pageTitle;
  }
}

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(DEFAULT_PORTFOLIO);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState("local");

  const fetchPortfolio = useCallback(async () => {
    try {
      const res = await fetch(apiUrl("/api/portfolio"));
      if (!res.ok) throw new Error("API unavailable");
      const data = await res.json();
      const merged = mergePortfolio(data.portfolio);
      setPortfolio(merged);
      setSource("mongodb");
      applyThemeToDocument(merged.theme, merged.branding);
    } catch {
      setPortfolio(DEFAULT_PORTFOLIO);
      setSource("local");
      applyThemeToDocument(DEFAULT_PORTFOLIO.theme, DEFAULT_PORTFOLIO.branding);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    applyThemeToDocument(DEFAULT_PORTFOLIO.theme, DEFAULT_PORTFOLIO.branding);
    fetchPortfolio();
  }, [fetchPortfolio]);

  useEffect(() => {
    applyThemeToDocument(portfolio.theme, portfolio.branding);
  }, [portfolio.theme, portfolio.branding]);

  const savePortfolio = useCallback(async (nextPortfolio, token) => {
    const res = await fetch(apiUrl("/api/portfolio"), {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(nextPortfolio),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Failed to save portfolio.");
    }
    const merged = mergePortfolio(data.portfolio);
    setPortfolio(merged);
    setSource("mongodb");
    applyThemeToDocument(merged.theme, merged.branding);
    return { ...data, portfolio: merged };
  }, []);

  const resetPortfolio = useCallback(async (token) => {
    const res = await fetch(apiUrl("/api/portfolio/reset"), {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Failed to reset portfolio.");
    }
    const merged = mergePortfolio(data.portfolio);
    setPortfolio(merged);
    setSource("mongodb");
    applyThemeToDocument(merged.theme, merged.branding);
    return { ...data, portfolio: merged };
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        setPortfolio,
        loading,
        source,
        refreshPortfolio: fetchPortfolio,
        savePortfolio,
        resetPortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
