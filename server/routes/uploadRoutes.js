const express = require("express");
const router = express.Router();
const upload = require("../controllers/uploadController");
const extractTextFromPDF = require("../services/parserService");

router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const filePath = req.file.path;

    // Extract text
    const text = await extractTextFromPDF(filePath);

    res.json({
      message: "File uploaded & parsed ✅",
      file: req.file.filename,
      extractedText: text.substring(0, 500) // show first 500 chars
    });
  } catch (error) {
    res.status(500).json({ error: "Parsing failed" });
  }
});

module.exports = router;