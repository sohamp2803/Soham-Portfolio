import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Palette,
  Save,
  Settings,
  Sparkles,
  Type,
  UserRound,
  Wrench,
  X,
  Phone,
  Database,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { usePortfolio } from "../context/PortfolioContext";
import { ThemeTab } from "../components/admin/tabs/ThemeTab";
import {
  AboutTab,
  BrandingTab,
  ContactFooterTab,
  HeroMarqueeTab,
  ProjectsTab,
  SettingsTab,
  SkillsTab,
} from "../components/admin/tabs/ContentTabs";

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "theme", label: "Colors & Fonts", icon: Palette },
  { id: "branding", label: "Branding & Nav", icon: Type },
  { id: "hero", label: "Hero & Marquee", icon: Sparkles },
  { id: "about", label: "About Me", icon: UserRound },
  { id: "skills", label: "Skills & Tech", icon: Wrench },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "contact", label: "Contact & Footer", icon: Phone },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function AdminDashboard() {
  const { admin, token, logout } = useAuth();
  const { portfolio, source, savePortfolio, resetPortfolio } = usePortfolio();
  const [activeTab, setActiveTab] = useState("overview");
  const [draft, setDraft] = useState(portfolio);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [toast, setToast] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (!dirty) {
      setDraft(portfolio);
    }
  }, [portfolio, dirty]);

  const showToast = (type, message) => {
    setToast({ type, message });
    window.setTimeout(() => setToast(null), 3500);
  };

  const updateSection = (section, data) => {
    setDraft((prev) => ({ ...prev, [section]: data }));
    setDirty(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = await savePortfolio(draft, token);
      if (data?.portfolio) {
        setDraft(data.portfolio);
      }
      setDirty(false);
      showToast("success", "All changes saved to MongoDB!");
    } catch (err) {
      showToast("error", err.message || "Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    const confirmed = window.confirm(
      "Reset the entire portfolio back to original defaults? This overwrites MongoDB data."
    );
    if (!confirmed) return;
    setResetting(true);
    try {
      const data = await resetPortfolio(token);
      setDraft(data.portfolio);
      setDirty(false);
      showToast("success", "Portfolio reset to original defaults.");
    } catch (err) {
      showToast("error", err.message || "Failed to reset portfolio.");
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="admin-font min-h-screen w-full bg-[#080808] text-white flex select-text">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#0f0f0f] border-r border-white/10 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              Portfolio CMS
            </h1>
            <p className="text-xs text-neutral-400 truncate max-w-[165px]">
              {admin?.email || "admin"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#9ad872]/15 text-[#9ad872] border border-[#9ad872]/25"
                    : "text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 text-xs text-neutral-300">
            <Database className="w-3.5 h-3.5 text-[#9ad872]" />
            <span>DB: {source === "mongodb" ? "MongoDB Live" : "Local Fallback"}</span>
          </div>
          <Link
            to="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-white/10 text-xs text-neutral-300 hover:text-white hover:bg-white/5 transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Live Portfolio
          </Link>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-red-500/20 bg-red-500/10 text-xs text-red-300 hover:bg-red-500/20 transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-[#080808]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-xl border border-white/10 p-2 text-neutral-300 hover:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white">
                {TABS.find((t) => t.id === activeTab)?.label}
              </h2>
              <p className="text-xs text-neutral-400">
                {dirty
                  ? "Unsaved changes — click Save Changes to publish"
                  : "All changes synced"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#9ad872] hover:bg-[#a9e483] disabled:opacity-60 text-black font-semibold px-4 sm:px-5 py-2.5 text-sm transition cursor-pointer shrink-0"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </header>

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50">
            <div
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium shadow-2xl border ${
                toast.type === "success"
                  ? "bg-[#132010] border-[#9ad872]/40 text-[#9ad872]"
                  : "bg-[#241010] border-red-500/40 text-red-300"
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {toast.message}
            </div>
          </div>
        )}

        {/* Active Tab Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: "Projects",
                    value: draft.projects?.items?.length || 0,
                    tab: "projects",
                  },
                  {
                    label: "Skill Categories",
                    value: draft.skills?.categories?.length || 0,
                    tab: "skills",
                  },
                  {
                    label: "Tech Icons",
                    value: draft.skills?.techIcons?.length || 0,
                    tab: "skills",
                  },
                  {
                    label: "Contact Links",
                    value: draft.contact?.items?.length || 0,
                    tab: "contact",
                  },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => setActiveTab(stat.tab)}
                    className="text-left rounded-2xl border border-white/10 bg-[#121212] hover:border-[#9ad872]/40 p-5 transition cursor-pointer"
                  >
                    <p className="text-xs uppercase tracking-wider text-neutral-400">
                      {stat.label}
                    </p>
                    <p className="text-3xl font-bold text-white mt-2">
                      {stat.value}
                    </p>
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#121212] p-6 space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  Quick Controls
                </h3>
                <p className="text-sm text-neutral-400">
                  Every part of your portfolio—hero text, chibi image, marquee, about photo &amp; bio, skills, projects, colors, fonts, contact links, resume PDF, and footer—is controlled here and persisted to MongoDB.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {TABS.filter((t) => t.id !== "overview").map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className="rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-[#9ad872]/40 px-4 py-2 text-sm text-neutral-200 transition cursor-pointer"
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "theme" && (
            <ThemeTab draft={draft} updateSection={updateSection} />
          )}
          {activeTab === "branding" && (
            <BrandingTab draft={draft} updateSection={updateSection} />
          )}
          {activeTab === "hero" && (
            <HeroMarqueeTab
              draft={draft}
              updateSection={updateSection}
              token={token}
            />
          )}
          {activeTab === "about" && (
            <AboutTab
              draft={draft}
              updateSection={updateSection}
              token={token}
            />
          )}
          {activeTab === "skills" && (
            <SkillsTab draft={draft} updateSection={updateSection} />
          )}
          {activeTab === "projects" && (
            <ProjectsTab
              draft={draft}
              updateSection={updateSection}
              token={token}
            />
          )}
          {activeTab === "contact" && (
            <ContactFooterTab
              draft={draft}
              updateSection={updateSection}
              token={token}
            />
          )}
          {activeTab === "settings" && (
            <SettingsTab
              token={token}
              onReset={handleReset}
              resetting={resetting}
            />
          )}
        </main>
      </div>
    </div>
  );
}
