const express = require("express");
const router = express.Router();

const { scrapeWebsite } = require("../services/scraper");
const { runChecks } = require("../services/ruleEngine");
const { generateDecisions } = require("../services/ai");
const { generatePalette } = require("../services/palette");

// POST /api/analyze  { url: "https://example.com", businessDescription?: "..." }
router.post("/analyze", async (req, res) => {
  const { url, businessDescription } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required." });
  }

  try {
    const { rawHtml, siteData } = await scrapeWebsite(url);
    const { issues, overallScore } = runChecks(siteData);
    const palette = generatePalette(); // hackathon default base color; swap for a scraped one if you extract it

    let aiDecisions = null;
    let aiError = null;
    try {
      aiDecisions = await generateDecisions(
        siteData,
        issues,
        businessDescription,
      );
    } catch (err) {
      // AI failing should never break the whole response - rule-based results still work
      console.error("AI decision generation failed:", err.message);
      aiError =
        "AI suggestions unavailable right now, rule-based results still included.";
    }

    res.json({
      siteData,
      rawHtml, // needed later by /apply - frontend should hold onto this
      businessDescription: businessDescription || null,
      ruleBasedIssues: issues,
      overallScore,
      palette,
      aiDecisions,
      aiError,
    });
  } catch (err) {
    console.error("Analyze failed:", err.message);
    res
      .status(500)
      .json({
        error: "Failed to analyze website. Check the URL and try again.",
      });
  }
});

module.exports = router;
