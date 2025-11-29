const fs = require('fs');
const path = require('path');
const readline = require('readline');
const axios = require('axios');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const uploadPDF = async (filePath) => {
    const fileStream = fs.createReadStream(filePath);
    const formData = new FormData();
    formData.append('file', fileStream);

    try {
        const response = await axios.post('http://localhost:5000/api/pdf/extract', formData, {
            headers: {
                ...formData.getHeaders()
            }
        });
        console.log('Extracted Text:', response.data.text);
    } catch (error) {
        console.error('Error uploading PDF:', error.message);
    }
};

const promptUserForFile = () => {
    rl.question('Please enter the path to the PDF file: ', (filePath) => {
        if (fs.existsSync(filePath) && path.extname(filePath) === '.pdf') {
            uploadPDF(filePath);
        } else {
            console.log('Invalid file path or file is not a PDF. Please try again.');
            promptUserForFile();
        }
    });
};

promptUserForFile();