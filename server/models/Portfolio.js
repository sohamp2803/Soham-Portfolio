import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "main",
      unique: true,
    },
    theme: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    branding: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    hero: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    marquee: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    about: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    skills: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    projects: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    contact: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    footer: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true, minimize: false }
);

export default mongoose.model("Portfolio", portfolioSchema);
