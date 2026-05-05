const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

/**
 * Parses a base64 encoded document and extracts its text.
 * @param {string} base64Data - The base64 encoded file string.
 * @param {string} mimeType - The mime type of the file.
 * @returns {Promise<string>} The extracted text.
 */
async function parseDocument(base64Data, mimeType) {
  const buffer = Buffer.from(base64Data, 'base64');
  
  try {
    if (mimeType === 'application/pdf') {
      const data = await pdfParse(buffer);
      if (!data.text || data.text.trim().length === 0) {
        throw new Error('EMPTY_TEXT');
      }
      return data.text.trim();
    } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const data = await mammoth.extractRawText({ buffer });
      if (!data.value || data.value.trim().length === 0) {
        throw new Error('EMPTY_TEXT');
      }
      return data.value.trim();
    } else {
      throw new Error('UNSUPPORTED_FORMAT');
    }
  } catch (error) {
    if (error.message === 'EMPTY_TEXT') {
      throw new Error('The document appears to be scanned or empty. Please upload a text-based PDF or DOCX.');
    }
    throw new Error(`Failed to parse document: ${error.message}`);
  }
}

module.exports = { parseDocument };
