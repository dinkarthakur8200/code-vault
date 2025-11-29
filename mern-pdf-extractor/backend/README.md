# MERN PDF Extractor

This project is a MERN stack application that allows users to extract text from PDF files through a command-line interface. The application consists of a backend built with Node.js and Express, and a frontend that serves as a CLI for user interaction.

## Backend

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd mern-pdf-extractor/backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the server:**
   ```bash
   npm start
   ```

   The server will start on `http://localhost:5000`.

### API Endpoints

- **POST /api/pdf/extract**
  - Description: Upload a PDF file to extract text.
  - Request Body: Form-data containing the PDF file.
  - Response: Extracted text from the PDF.

### Folder Structure

- **src/app.js**: Entry point of the backend application, sets up the Express server and routes.
- **src/controllers/pdfController.js**: Contains the PdfController class for handling PDF extraction requests.
- **src/routes/pdfRoutes.js**: Defines the routes for PDF extraction functionality.
- **src/utils/pdfExtractor.js**: Utility functions for extracting text from PDF files.

## Frontend

### Setup Instructions

1. **Navigate to the frontend directory:**
   ```bash
   cd mern-pdf-extractor/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the CLI:**
   ```bash
   node src/cli.js
   ```

### Usage

- The CLI will prompt you to upload a PDF file. After uploading, it will display the extracted text.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.