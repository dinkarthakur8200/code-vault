# MERN PDF Extractor

This project is a MERN stack application that allows users to extract text from PDF files through a command-line interface. The application consists of a backend server built with Express and a frontend CLI for user interaction.

## Project Structure

```
mern-pdf-extractor
├── backend
│   ├── src
│   │   ├── app.js
│   │   ├── controllers
│   │   │   └── pdfController.js
│   │   ├── routes
│   │   │   └── pdfRoutes.js
│   │   └── utils
│   │       └── pdfExtractor.js
│   ├── package.json
│   └── README.md
├── frontend
│   ├── src
│   │   ├── cli.js
│   │   └── utils
│   │       └── api.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Backend Setup

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install the required dependencies:
   ```
   npm install
   ```

3. Start the backend server:
   ```
   npm start
   ```

## Frontend Setup

1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install the required dependencies:
   ```
   npm install
   ```

3. Run the CLI application:
   ```
   node src/cli.js
   ```

## Usage

1. Use the CLI to upload a PDF file.
2. The application will send the PDF to the backend for text extraction.
3. The extracted text will be displayed in the CLI.

## Technologies Used

- MongoDB
- Express.js
- React.js
- Node.js
- PDF processing libraries (e.g., pdf-lib or pdf-parse)

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.