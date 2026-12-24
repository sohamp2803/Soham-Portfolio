import { Router } from "express";
import Portfolio from "../models/Portfolio.js";
import { verifyAdmin } from "../middleware/auth.js";
import { DEFAULT_PORTFOLIO } from "../seed/defaultPortfolio.js";

const router = Router();

const ALLOWED_SECTIONS = [
  "theme",
  "branding",
  "hero",
  "marquee",
  "about",
  "skills",
  "projects",
  "contact",
  "footer",
];

// Public: fetch full portfolio content
router.get("/", async (_req, res) => {
  try {
    let doc = await Portfolio.findOne({ key: "main" }).lean();
    if (!doc) {
      doc = await Portfolio.create({ key: "main", ...DEFAULT_PORTFOLIO });
    }
    return res.json({ portfolio: doc });
  } catch (err) {
    console.error("Fetch portfolio error:", err);
    return res.status(500).json({ message: "Failed to load portfolio data." });
  }
});

// Protected: update entire portfolio
router.put("/", verifyAdmin, async (req, res) => {
  try {
    const update = {};
    for (const section of ALLOWED_SECTIONS) {
      if (req.body && req.body[section] !== undefined) {
        update[section] = req.body[section];
      }
    }

    const doc = await Portfolio.findOneAndUpdate(
      { key: "main" },
      { $set: update },
      { new: true, upsert: true }
    ).lean();

    return res.json({ portfolio: doc, message: "Portfolio saved successfully." });
  } catch (err) {
    console.error("Update portfolio error:", err);
    return res.status(500).json({ message: "Failed to update portfolio." });
  }
});

// Protected: update single section
router.patch("/:section", verifyAdmin, async (req, res) => {
  const { section } = req.params;
  if (!ALLOWED_SECTIONS.includes(section)) {
    return res.status(400).json({ message: `Invalid section: ${section}` });
  }

  try {
    const doc = await Portfolio.findOneAndUpdate(
      { key: "main" },
      { $set: { [section]: req.body } },
      { new: true, upsert: true }
    ).lean();

    return res.json({
      portfolio: doc,
      message: `${section} updated successfully.`,
    });
  } catch (err) {
    console.error("Patch section error:", err);
    return res.status(500).json({ message: `Failed to update ${section}.` });
  }
});

// Protected: reset to defaults
router.post("/reset", verifyAdmin, async (_req, res) => {
  try {
    const doc = await Portfolio.findOneAndUpdate(
      { key: "main" },
      { $set: { key: "main", ...DEFAULT_PORTFOLIO } },
      { new: true, upsert: true }
    ).lean();

    return res.json({
      portfolio: doc,
      message: "Portfolio reset to original defaults.",
    });
  } catch (err) {
    console.error("Reset portfolio error:", err);
    return res.status(500).json({ message: "Failed to reset portfolio." });
  }
});

export default router;
