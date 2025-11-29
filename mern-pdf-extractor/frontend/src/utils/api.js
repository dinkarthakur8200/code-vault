import axios from 'axios';

const API_URL = 'http://localhost:5000/api/pdf';

export const uploadPDF = async (file) => {
    const formData = new FormData();
    formData.append('pdf', file);

    try {
        const response = await axios.post(`${API_URL}/extract`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        throw new Error('Error uploading PDF: ' + error.message);
    }
};