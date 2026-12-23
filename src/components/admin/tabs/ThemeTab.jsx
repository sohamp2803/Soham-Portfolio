import { ColorField, FontSelect } from "../AdminFields";

export function ThemeTab({ draft, updateSection }) {
  const theme = draft.theme || {};
  const setTheme = (key, value) =>
    updateSection("theme", { ...theme, [key]: value });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-white mb-1">Color Palette</h3>
        <p className="text-xs text-neutral-400 mb-5">
          Change any color across the entire portfolio. Updates live when you save.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <ColorField
            label="Primary Background"
            value={theme.primaryBg}
            onChange={(v) => setTheme("primaryBg", v)}
          />
          <ColorField
            label="Section Background"
            value={theme.pageBg}
            onChange={(v) => setTheme("pageBg", v)}
          />
          <ColorField
            label="Card Surface"
            value={theme.surfaceBg}
            onChange={(v) => setTheme("surfaceBg", v)}
          />
          <ColorField
            label="Primary Accent (Sparkles / Footer)"
            value={theme.accentPrimary}
            onChange={(v) => setTheme("accentPrimary", v)}
          />
          <ColorField
            label="Secondary Accent (Hero Script)"
            value={theme.accentSecondary}
            onChange={(v) => setTheme("accentSecondary", v)}
          />
          <ColorField
            label="Highlight Blue (Underlines / Hover)"
            value={theme.accentBlue}
            onChange={(v) => setTheme("accentBlue", v)}
          />
          <ColorField
            label="Marquee Background"
            value={theme.marqueeBg}
            onChange={(v) => setTheme("marqueeBg", v)}
          />
          <ColorField
            label="Marquee Text Stroke"
            value={theme.marqueeTextColor}
            onChange={(v) => setTheme("marqueeTextColor", v)}
          />
          <ColorField
            label="Primary Text"
            value={theme.textPrimary}
            onChange={(v) => setTheme("textPrimary", v)}
          />
          <ColorField
            label="Secondary Text"
            value={theme.textSecondary}
            onChange={(v) => setTheme("textSecondary", v)}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-white mb-1">Typography &amp; Fonts</h3>
        <p className="text-xs text-neutral-400 mb-5">
          Pick from all 9 bundled custom fonts or system fonts for each slot.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <FontSelect
            label="Display Font (Logo / Hero / Footer)"
            value={theme.displayFont}
            onChange={(v) => setTheme("displayFont", v)}
          />
          <FontSelect
            label="Heading Font (Nav / Skills Title)"
            value={theme.headingFont}
            onChange={(v) => setTheme("headingFont", v)}
          />
          <FontSelect
            label="Body Font (About / Cards / Contact)"
            value={theme.bodyFont}
            onChange={(v) => setTheme("bodyFont", v)}
          />
          <FontSelect
            label="Hero Script Font (Web Developer)"
            value={theme.scriptFont}
            onChange={(v) => setTheme("scriptFont", v)}
          />
          <FontSelect
            label="Signature Font (About / My Works)"
            value={theme.signatureFont}
            onChange={(v) => setTheme("signatureFont", v)}
          />
          <FontSelect
            label="Footer Script Font (You)"
            value={theme.footerScriptFont}
            onChange={(v) => setTheme("footerScriptFont", v)}
          />
        </div>

        {/* Live Preview Box */}
        <div
          className="mt-6 rounded-2xl border border-white/10 p-6 overflow-hidden"
          style={{ backgroundColor: theme.primaryBg || "#000000" }}
        >
          <p className="text-[11px] uppercase tracking-wider text-neutral-400 mb-3">
            Live Theme Preview
          </p>
          <div className="flex flex-wrap items-baseline gap-4">
            <span
              className="text-4xl tracking-wider font-bold"
              style={{
                fontFamily: theme.displayFont || "font3",
                color: theme.textPrimary || "#fff",
              }}
            >
              {draft.hero?.title || "PORTFOLIO"}
            </span>
            <span
              className="text-3xl"
              style={{
                fontFamily: theme.scriptFont || "font4",
                color: theme.accentSecondary || "#8a2be2",
              }}
            >
              {draft.hero?.subtitleFirst || "Web"}{" "}
              {draft.hero?.subtitleSecond || "Developer"}
            </span>
            <span
              className="text-2xl"
              style={{
                fontFamily: theme.footerScriptFont || "font9",
                color: theme.accentPrimary || "#9ad872",
              }}
            >
              {draft.footer?.lowerText || "You"}
            </span>
          </div>
          <p
            className="mt-3 text-sm max-w-xl"
            style={{
              fontFamily: theme.bodyFont || "font5",
              color: theme.textSecondary || "#ccc",
            }}
          >
            This is how your body typography and secondary text color look on the live portfolio.
          </p>
        </div>
      </div>
    </div>
  );
}
