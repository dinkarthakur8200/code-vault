# MERN PDF Extractor

This project is a command-line interface (CLI) application built using the MERN stack that allows users to extract text from PDF files. The application consists of a backend server that handles PDF processing and a frontend CLI for user interaction.

## Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the CLI application:**
   ```bash
   node src/cli.js
   ```

## Usage

- When you run the CLI application, you will be prompted to upload a PDF file.
- The application will send the PDF file to the backend for processing.
- Once the text is extracted, it will be displayed in the terminal.

## Dependencies

- This project uses the following dependencies:
  - `axios`: For making HTTP requests to the backend.
  - `inquirer`: For handling user input in the CLI.

## Contributing

If you would like to contribute to this project, please fork the repository and submit a pull request. 

## License

This project is licensed under the MIT License.