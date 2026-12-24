import { ArrowDown, ArrowUp, GripVertical, Plus, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import {
  ColorField,
  FileUploadField,
  TextArea,
  TextInput,
} from "../AdminFields";
import { apiUrl } from "../../../config/api";
import { getAutoTextColor, resolveImage } from "../../../data/portfolioData";

export function BrandingTab({ draft, updateSection }) {
  const branding = draft.branding || {};
  const navLinks = branding.navLinks || [];
  const mobileLinks = branding.mobileLinks || [];

  const setField = (key, value) =>
    updateSection("branding", { ...branding, [key]: value });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Branding &amp; Header</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextInput
            label="Logo Text"
            value={branding.logoText || ""}
            onChange={(e) => setField("logoText", e.target.value)}
          />
          <TextInput
            label="Browser Tab Title"
            value={branding.pageTitle || ""}
            onChange={(e) => setField("pageTitle", e.target.value)}
          />
          <TextInput
            label="CTA Button Text"
            value={branding.ctaText || ""}
            onChange={(e) => setField("ctaText", e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Desktop Navbar Links</h3>
          <button
            type="button"
            onClick={() =>
              setField("navLinks", [...navLinks, { label: "New Link", href: "#p2" }])
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#9ad872]/15 hover:bg-[#9ad872]/25 text-[#9ad872] px-3 py-1.5 text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Link
          </button>
        </div>
        <div className="space-y-3">
          {navLinks.map((link, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
              <TextInput
                label="Label"
                value={link.label}
                onChange={(e) => {
                  const next = [...navLinks];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setField("navLinks", next);
                }}
              />
              <TextInput
                label="Target Anchor"
                value={link.href}
                onChange={(e) => {
                  const next = [...navLinks];
                  next[idx] = { ...next[idx], href: e.target.value };
                  setField("navLinks", next);
                }}
              />
              <button
                type="button"
                onClick={() =>
                  setField(
                    "navLinks",
                    navLinks.filter((_, i) => i !== idx)
                  )
                }
                className="rounded-xl border border-white/10 p-2.5 text-neutral-400 hover:bg-red-500/20 hover:text-red-300 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Mobile Drawer Links</h3>
          <button
            type="button"
            onClick={() =>
              setField("mobileLinks", [
                ...mobileLinks,
                { id: `mobile-${Date.now()}`, label: "New Link", target: "#p2" },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#9ad872]/15 hover:bg-[#9ad872]/25 text-[#9ad872] px-3 py-1.5 text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Link
          </button>
        </div>
        <div className="space-y-3">
          {mobileLinks.map((link, idx) => (
            <div key={link.id || idx} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
              <TextInput
                label="Label"
                value={link.label}
                onChange={(e) => {
                  const next = [...mobileLinks];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setField("mobileLinks", next);
                }}
              />
              <TextInput
                label="Target Anchor"
                value={link.target}
                onChange={(e) => {
                  const next = [...mobileLinks];
                  next[idx] = { ...next[idx], target: e.target.value };
                  setField("mobileLinks", next);
                }}
              />
              <button
                type="button"
                onClick={() =>
                  setField(
                    "mobileLinks",
                    mobileLinks.filter((_, i) => i !== idx)
                  )
                }
                className="rounded-xl border border-white/10 p-2.5 text-neutral-400 hover:bg-red-500/20 hover:text-red-300 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroMarqueeTab({ draft, updateSection, token }) {
  const hero = draft.hero || {};
  const marquee = draft.marquee || {};
  const items = marquee.items || [];

  const setHero = (key, value) => updateSection("hero", { ...hero, [key]: value });
  const setMarqueeItems = (next) => updateSection("marquee", { ...marquee, items: next });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-5">
        <h3 className="text-lg font-semibold text-white">Hero Section</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextInput
            label="Main Big Heading"
            value={hero.title || ""}
            onChange={(e) => setHero("title", e.target.value)}
          />
          <TextInput
            label="Subtitle Part 1"
            value={hero.subtitleFirst || ""}
            onChange={(e) => setHero("subtitleFirst", e.target.value)}
          />
          <TextInput
            label="Subtitle Part 2"
            value={hero.subtitleSecond || ""}
            onChange={(e) => setHero("subtitleSecond", e.target.value)}
          />
        </div>
        <FileUploadField
          label="Hero Center Image (Chibi)"
          value={hero.chibiImage || ""}
          previewSrc={resolveImage(hero.chibiImage, "chibi")}
          onChange={(v) => setHero("chibiImage", v)}
          token={token}
        />
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Marquee Ticker Items</h3>
          <button
            type="button"
            onClick={() => setMarqueeItems([...items, "CREATIVE DEVELOPER"])}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#9ad872]/15 hover:bg-[#9ad872]/25 text-[#9ad872] px-3 py-1.5 text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Item
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                value={item}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = e.target.value;
                  setMarqueeItems(next);
                }}
                className="flex-1 rounded-xl bg-black/50 border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#9ad872]/60"
              />
              <button
                type="button"
                onClick={() => setMarqueeItems(items.filter((_, i) => i !== idx))}
                className="rounded-xl border border-white/10 p-2.5 text-neutral-400 hover:bg-red-500/20 hover:text-red-300 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutTab({ draft, updateSection, token }) {
  const about = draft.about || {};
  const paragraphs = about.paragraphs || [];
  const setAbout = (key, value) => updateSection("about", { ...about, [key]: value });

  return (
    <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-5">
      <h3 className="text-lg font-semibold text-white">About Me Section</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TextInput
          label="Title Reveal Text"
          value={about.sectionTitle || ""}
          onChange={(e) => setAbout("sectionTitle", e.target.value)}
        />
        <TextInput
          label="Upper Script Heading"
          value={about.upperTitle || ""}
          onChange={(e) => setAbout("upperTitle", e.target.value)}
        />
      </div>

      <FileUploadField
        label="About Me Photo"
        value={about.image || ""}
        previewSrc={resolveImage(about.image, "about")}
        onChange={(v) => setAbout("image", v)}
        token={token}
      />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
            Paragraphs
          </span>
          <button
            type="button"
            onClick={() => setAbout("paragraphs", [...paragraphs, ""])}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#9ad872]/15 hover:bg-[#9ad872]/25 text-[#9ad872] px-3 py-1.5 text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Paragraph
          </button>
        </div>
        {paragraphs.map((p, idx) => (
          <div key={idx} className="flex gap-2 items-start">
            <div className="flex-1">
              <TextArea
                rows={4}
                value={p}
                onChange={(e) => {
                  const next = [...paragraphs];
                  next[idx] = e.target.value;
                  setAbout("paragraphs", next);
                }}
              />
            </div>
            <button
              type="button"
              onClick={() =>
                setAbout(
                  "paragraphs",
                  paragraphs.filter((_, i) => i !== idx)
                )
              }
              className="mt-1 rounded-xl border border-white/10 p-2.5 text-neutral-400 hover:bg-red-500/20 hover:text-red-300 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillsTab({ draft, updateSection }) {
  const skills = draft.skills || {};
  const techIcons = skills.techIcons || [];
  const categories = skills.categories || [];
  const setSkills = (key, value) => updateSection("skills", { ...skills, [key]: value });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Skills Headings</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TextInput
            label="Title Reveal Text"
            value={skills.sectionTitle || ""}
            onChange={(e) => setSkills("sectionTitle", e.target.value)}
          />
          <TextInput
            label="Top Heading"
            value={skills.headerTitle || ""}
            onChange={(e) => setSkills("headerTitle", e.target.value)}
          />
          <TextInput
            label="Middle Heading"
            value={skills.midTitle || ""}
            onChange={(e) => setSkills("midTitle", e.target.value)}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Tech Stack Icons</h3>
          <button
            type="button"
            onClick={() =>
              setSkills("techIcons", [
                ...techIcons,
                { type: "icon", className: "devicon-react-original colored", alt: "React" },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#9ad872]/15 hover:bg-[#9ad872]/25 text-[#9ad872] px-3 py-1.5 text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Icon
          </button>
        </div>
        <div className="space-y-3">
          {techIcons.map((icon, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-[120px_1fr_140px_auto] gap-3 items-end"
            >
              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1.5">
                  Type
                </label>
                <select
                  value={icon.type || "icon"}
                  onChange={(e) => {
                    const next = [...techIcons];
                    next[idx] = { ...next[idx], type: e.target.value };
                    setSkills("techIcons", next);
                  }}
                  className="w-full rounded-xl bg-black/50 border border-white/10 px-3 py-2.5 text-sm text-white"
                >
                  <option value="icon" className="bg-[#121212]">Devicon</option>
                  <option value="img" className="bg-[#121212]">Image URL</option>
                </select>
              </div>
              {icon.type === "img" ? (
                <TextInput
                  label="Image URL"
                  value={icon.src || ""}
                  onChange={(e) => {
                    const next = [...techIcons];
                    next[idx] = { ...next[idx], src: e.target.value };
                    setSkills("techIcons", next);
                  }}
                />
              ) : (
                <TextInput
                  label="Devicon Class"
                  value={icon.className || ""}
                  onChange={(e) => {
                    const next = [...techIcons];
                    next[idx] = { ...next[idx], className: e.target.value };
                    setSkills("techIcons", next);
                  }}
                />
              )}
              <TextInput
                label="Label"
                value={icon.alt || ""}
                onChange={(e) => {
                  const next = [...techIcons];
                  next[idx] = { ...next[idx], alt: e.target.value };
                  setSkills("techIcons", next);
                }}
              />
              <button
                type="button"
                onClick={() =>
                  setSkills(
                    "techIcons",
                    techIcons.filter((_, i) => i !== idx)
                  )
                }
                className="rounded-xl border border-white/10 p-2.5 text-neutral-400 hover:bg-red-500/20 hover:text-red-300 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Skill Category Cards</h3>
          <button
            type="button"
            onClick={() =>
              setSkills("categories", [
                ...categories,
                { title: "New Category", items: ["Skill 1"] },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#9ad872]/15 hover:bg-[#9ad872]/25 text-[#9ad872] px-3 py-1.5 text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Category
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-white/10 bg-black/30 p-4 space-y-3"
            >
              <div className="flex gap-2 items-end">
                <TextInput
                  label="Category Title"
                  className="flex-1"
                  value={cat.title || ""}
                  onChange={(e) => {
                    const next = [...categories];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setSkills("categories", next);
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    setSkills(
                      "categories",
                      categories.filter((_, i) => i !== idx)
                    )
                  }
                  className="rounded-xl border border-white/10 p-2.5 text-neutral-400 hover:bg-red-500/20 hover:text-red-300 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <TextArea
                label="Skills (one per line)"
                rows={4}
                value={(cat.items || []).join("\n")}
                onChange={(e) => {
                  const next = [...categories];
                  next[idx] = {
                    ...next[idx],
                    items: e.target.value.split("\n"),
                  };
                  setSkills("categories", next);
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectsTab({ draft, updateSection, token }) {
  const projects = draft.projects || {};
  const items = projects.items || [];
  const [dragIdx, setDragIdx] = useState(null);
  const [dragOverIdx, setDragOverIdx] = useState(null);

  const setProjects = (key, value) =>
    updateSection("projects", { ...projects, [key]: value });

  const updateProject = (idx, patch) => {
    const next = [...items];
    next[idx] = { ...next[idx], ...patch };
    setProjects("items", next);
  };

  const moveProject = (fromIdx, toIdx) => {
    if (toIdx < 0 || toIdx >= items.length || fromIdx === toIdx) return;
    const next = [...items];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setProjects("items", next);
  };

  const handleDragStart = (idx) => {
    setDragIdx(idx);
  };

  const handleDragOver = (e, idx) => {
    e.preventDefault();
    if (dragOverIdx !== idx) {
      setDragOverIdx(idx);
    }
  };

  const handleDrop = (e, idx) => {
    e.preventDefault();
    if (dragIdx !== null && dragIdx !== idx) {
      moveProject(dragIdx, idx);
    }
    setDragIdx(null);
    setDragOverIdx(null);
  };

  const handleDragEnd = () => {
    setDragIdx(null);
    setDragOverIdx(null);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">Projects Manager</h3>
            <p className="text-xs text-neutral-400">
              Add, edit, remove, drag-and-drop or use arrows to change card sequence, change colors, or upload screenshots.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setProjects("items", [
                ...items,
                {
                  id: `project-${Date.now()}`,
                  title: "New Project",
                  description: "Describe your project here.",
                  image: "",
                  imageAlt: "Project screenshot",
                  imageClassName: "",
                  cardBg: "#9ad872",
                  liveUrl: "https://",
                  repoUrl: "https://github.com/",
                  tech: [
                    { type: "icon", className: "devicon-react-original colored", alt: "React" },
                  ],
                },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#9ad872] hover:bg-[#a9e483] text-black px-4 py-2 text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Project
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            label="Title Reveal Text"
            value={projects.sectionTitle || ""}
            onChange={(e) => setProjects("sectionTitle", e.target.value)}
          />
          <TextInput
            label="Upper Script Title"
            value={projects.upperTitle || ""}
            onChange={(e) => setProjects("upperTitle", e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-5">
        {items.map((project, idx) => (
          <div
            key={project.id || idx}
            draggable
            onDragStart={() => handleDragStart(idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDrop={(e) => handleDrop(e, idx)}
            onDragEnd={handleDragEnd}
            className={`rounded-2xl border bg-[#121212] p-5 sm:p-6 space-y-4 transition ${
              dragOverIdx === idx && dragIdx !== idx
                ? "border-[#9ad872] ring-2 ring-[#9ad872]/30"
                : dragIdx === idx
                  ? "border-white/25 opacity-60"
                  : "border-white/10"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span
                  title="Drag to reorder"
                  className="text-neutral-500 hover:text-neutral-200 cursor-grab active:cursor-grabbing"
                >
                  <GripVertical className="w-4 h-4" />
                </span>
                <span
                  className="w-4 h-4 rounded-full border border-white/20 shrink-0"
                  style={{ background: project.cardBg || "#9ad872" }}
                />
                <h4 className="font-semibold text-white">
                  #{idx + 1} — {project.title || "Untitled Project"}
                </h4>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  title="Move Up"
                  disabled={idx === 0}
                  onClick={() => moveProject(idx, idx - 1)}
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed p-1.5 cursor-pointer transition"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  title="Move Down"
                  disabled={idx === items.length - 1}
                  onClick={() => moveProject(idx, idx + 1)}
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed p-1.5 cursor-pointer transition"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setProjects(
                      "items",
                      items.filter((_, i) => i !== idx)
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/20 bg-red-500/10 hover:bg-red-500/20 text-red-300 px-3 py-1.5 text-xs cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <TextInput
                label="Project Title"
                value={project.title || ""}
                onChange={(e) => updateProject(idx, { title: e.target.value })}
              />
              <ColorField
                label="Card Background Color"
                value={
                  project.cardBg?.startsWith("#") ? project.cardBg : "#ffea6c"
                }
                onChange={(v) => updateProject(idx, { cardBg: v })}
              />
              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <ColorField
                    label={
                      project.textColor ? "Font Color (Custom)" : "Font Color (Auto)"
                    }
                    value={project.textColor || getAutoTextColor(project.cardBg)}
                    onChange={(v) => updateProject(idx, { textColor: v })}
                  />
                </div>
                <button
                  type="button"
                  title="Auto-detect font color from background"
                  onClick={() => updateProject(idx, { textColor: "" })}
                  className={`rounded-xl border px-3 py-3 text-xs font-medium cursor-pointer transition shrink-0 ${
                    !project.textColor
                      ? "border-[#9ad872]/50 bg-[#9ad872]/15 text-[#9ad872]"
                      : "border-white/10 bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  Auto
                </button>
              </div>
            </div>

            <TextArea
              label="Description"
              rows={3}
              value={project.description || ""}
              onChange={(e) => updateProject(idx, { description: e.target.value })}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextInput
                label="Live Demo URL"
                value={project.liveUrl || ""}
                onChange={(e) => updateProject(idx, { liveUrl: e.target.value })}
              />
              <TextInput
                label="GitHub Repo URL"
                value={project.repoUrl || ""}
                onChange={(e) => updateProject(idx, { repoUrl: e.target.value })}
              />
            </div>

            <FileUploadField
              label="Project Screenshot"
              value={project.image || ""}
              previewSrc={resolveImage(project.image, project.id)}
              onChange={(v) => updateProject(idx, { image: v })}
              token={token}
            />

            <TextInput
              label="Tech Devicon Classes (comma separated)"
              hint="e.g. devicon-html5-plain colored"
              value={(project.tech || [])
                .map((t) => (t.type === "img" ? `img:${t.src}` : t.className))
                .join(", ")}
              onChange={(e) => {
                const parsed = e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((entry) =>
                    entry.startsWith("img:")
                      ? { type: "img", src: entry.slice(4).trim(), alt: "tech" }
                      : { type: "icon", className: entry, alt: entry }
                  );
                updateProject(idx, { tech: parsed });
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ContactFooterTab({ draft, updateSection, token }) {
  const contact = draft.contact || {};
  const footer = draft.footer || {};
  const items = contact.items || [];
  const socialLinks = contact.socialLinks || [];

  const setContact = (key, value) =>
    updateSection("contact", { ...contact, [key]: value });
  const setFooter = (key, value) =>
    updateSection("footer", { ...footer, [key]: value });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Contact Headings &amp; Resume</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            label="Title Reveal Text"
            value={contact.sectionTitle || ""}
            onChange={(e) => setContact("sectionTitle", e.target.value)}
          />
          <TextInput
            label="Main Heading"
            value={contact.mainHeading || ""}
            onChange={(e) => setContact("mainHeading", e.target.value)}
          />
          <TextInput
            label="Big CTA Line 1"
            value={contact.workTogetherLine1 || ""}
            onChange={(e) => setContact("workTogetherLine1", e.target.value)}
          />
          <TextInput
            label="Big CTA Line 2"
            value={contact.workTogetherLine2 || ""}
            onChange={(e) => setContact("workTogetherLine2", e.target.value)}
          />
        </div>
        <FileUploadField
          label="Resume PDF URL (View & Download)"
          value={contact.resumeViewUrl || ""}
          onChange={(v) =>
            updateSection("contact", {
              ...contact,
              resumeViewUrl: v,
              resumeDownloadUrl: v,
            })
          }
          token={token}
          accept="application/pdf"
          isPdf
        />
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Contact Details</h3>
          <button
            type="button"
            onClick={() =>
              setContact("items", [
                ...items,
                { label: "New Item", value: "Details", href: "#", external: false },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#9ad872]/15 hover:bg-[#9ad872]/25 text-[#9ad872] px-3 py-1.5 text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Contact
          </button>
        </div>
        <div className="space-y-3">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-[160px_1fr_1fr_auto] gap-3 items-end"
            >
              <TextInput
                label="Label"
                value={item.label || ""}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setContact("items", next);
                }}
              />
              <TextInput
                label="Display Value"
                value={item.value || ""}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = { ...next[idx], value: e.target.value };
                  setContact("items", next);
                }}
              />
              <TextInput
                label="Href Link"
                value={item.href || ""}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = { ...next[idx], href: e.target.value };
                  setContact("items", next);
                }}
              />
              <button
                type="button"
                onClick={() =>
                  setContact(
                    "items",
                    items.filter((_, i) => i !== idx)
                  )
                }
                className="rounded-xl border border-white/10 p-2.5 text-neutral-400 hover:bg-red-500/20 hover:text-red-300 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Social Icon Buttons</h3>
          <button
            type="button"
            onClick={() =>
              setContact("socialLinks", [
                ...socialLinks,
                {
                  href: "https://",
                  external: true,
                  type: "icon",
                  className: "devicon-twitter-original",
                  ariaLabel: "Twitter",
                },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#9ad872]/15 hover:bg-[#9ad872]/25 text-[#9ad872] px-3 py-1.5 text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Social
          </button>
        </div>
        <div className="space-y-3">
          {socialLinks.map((link, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 md:grid-cols-[140px_1fr_1fr_auto] gap-3 items-end"
            >
              <TextInput
                label="Name"
                value={link.ariaLabel || ""}
                onChange={(e) => {
                  const next = [...socialLinks];
                  next[idx] = { ...next[idx], ariaLabel: e.target.value };
                  setContact("socialLinks", next);
                }}
              />
              <TextInput
                label="URL"
                value={link.href || ""}
                onChange={(e) => {
                  const next = [...socialLinks];
                  next[idx] = { ...next[idx], href: e.target.value };
                  setContact("socialLinks", next);
                }}
              />
              <TextInput
                label={link.type === "material" ? "Material Icon" : "Devicon Class"}
                value={link.type === "material" ? link.icon || "" : link.className || ""}
                onChange={(e) => {
                  const next = [...socialLinks];
                  next[idx] =
                    link.type === "material"
                      ? { ...next[idx], icon: e.target.value }
                      : { ...next[idx], className: e.target.value };
                  setContact("socialLinks", next);
                }}
              />
              <button
                type="button"
                onClick={() =>
                  setContact(
                    "socialLinks",
                    socialLinks.filter((_, i) => i !== idx)
                  )
                }
                className="rounded-xl border border-white/10 p-2.5 text-neutral-400 hover:bg-red-500/20 hover:text-red-300 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Footer Section</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextInput
            label="Upper Big Word"
            value={footer.upperText || ""}
            onChange={(e) => setFooter("upperText", e.target.value)}
          />
          <TextInput
            label="Lower Script Word"
            value={footer.lowerText || ""}
            onChange={(e) => setFooter("lowerText", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export function SettingsTab({ token, onReset, resetting }) {
  const [status, setStatus] = useState({ type: "", message: "" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onChangePassword = async (values) => {
    setStatus({ type: "", message: "" });
    try {
      const res = await fetch(apiUrl("/api/auth/change-password"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update password");
      setStatus({ type: "success", message: data.message });
      reset();
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-white mb-1">Change Admin Password</h3>
        <p className="text-xs text-neutral-400 mb-5">
          Update the password used to sign in at <code>/admin</code>.
        </p>

        {status.message && (
          <div
            className={`mb-4 rounded-xl px-4 py-3 text-sm border ${
              status.type === "success"
                ? "border-[#9ad872]/30 bg-[#9ad872]/10 text-[#9ad872]"
                : "border-red-500/30 bg-red-500/10 text-red-300"
            }`}
          >
            {status.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onChangePassword)} className="space-y-4">
          <div>
            <TextInput
              label="Current Password"
              type="password"
              {...register("currentPassword", { required: "Current password is required" })}
            />
            {errors.currentPassword && (
              <p className="mt-1 text-xs text-red-400">{errors.currentPassword.message}</p>
            )}
          </div>
          <div>
            <TextInput
              label="New Password"
              type="password"
              {...register("newPassword", {
                required: "New password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
            />
            {errors.newPassword && (
              <p className="mt-1 text-xs text-red-400">{errors.newPassword.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-xl bg-[#9ad872] hover:bg-[#a9e483] text-black font-semibold px-5 py-2.5 text-sm cursor-pointer disabled:opacity-60"
          >
            {isSubmitting ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>

      <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-white mb-1">Reset Portfolio to Defaults</h3>
        <p className="text-xs text-neutral-400 mb-4">
          Restore every section, color, font, project, and contact link back to the original portfolio seed in MongoDB.
        </p>
        <button
          type="button"
          onClick={onReset}
          disabled={resetting}
          className="rounded-xl border border-red-500/40 bg-red-500/15 hover:bg-red-500/25 text-red-300 font-medium px-4 py-2.5 text-sm cursor-pointer disabled:opacity-60"
        >
          {resetting ? "Resetting..." : "Reset All Content"}
        </button>
      </div>
    </div>
  );
}
