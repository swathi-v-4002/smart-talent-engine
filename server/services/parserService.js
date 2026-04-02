const fs = require("fs");
const pdfParse = require("pdf-parse");

const extractTextFromPDF = async (filePath) => {
  try {
    console.log("Reading file:", filePath);

    const dataBuffer = fs.readFileSync(filePath);

    const data = await pdfParse(dataBuffer);

    console.log("PDF parsed successfully");

    return data.text || "No text found";
  } catch (error) {
    console.error("Error parsing PDF:", error.message);
    return null;
  }
};

module.exports = extractTextFromPDF;