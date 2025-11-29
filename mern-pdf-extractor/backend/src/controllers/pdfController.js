class PdfController {
    async extractText(req, res) {
        try {
            const pdfFile = req.file; // Assuming you're using multer for file uploads
            if (!pdfFile) {
                return res.status(400).json({ message: 'No file uploaded' });
            }

            const extractedText = await extractTextFromPDF(pdfFile.path);
            return res.status(200).json({ text: extractedText });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: 'Error extracting text from PDF' });
        }
    }
}

module.exports = new PdfController();