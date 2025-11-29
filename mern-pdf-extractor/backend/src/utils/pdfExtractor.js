const fs = require('fs');
const pdf = require('pdf-parse');

const extractTextFromPDF = (pdfBuffer) => {
    return new Promise((resolve, reject) => {
        pdf(pdfBuffer).then(data => {
            resolve(data.text);
        }).catch(err => {
            reject(err);
        });
    });
};

module.exports = extractTextFromPDF;