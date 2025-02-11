import React, { useRef } from 'react'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import axios from 'axios';

export default function FileToMCQ() {
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleFileUpload = async (event:React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!fileInputRef.current || !fileInputRef.current.files || fileInputRef.current.files.length === 0) {
            console.error("No file selected.");
            return;
        }
        const file = fileInputRef.current.files[0];
      
        const formData = new FormData();
        // const file = event.target.elements.fileInput.files[0];
        formData.append('file', file);
        formData.append("noOfQuestions","5")
        formData.append("difficultyLevel","medium")
      
        try {
          const response = await axios.post('http://127.0.0.1:8000/upload/', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
            onUploadProgress: (progressEvent) => {
            //   const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            //   setUploadProgress(percentCompleted);
            },
          });
          console.log("Upload File Response : ",response);

          const parsedResponse = JSON.parse(response?.data?.questions);
          console.log("Parsed Response : ",parsedResponse );

        //   setUploadComplete(true);
        } catch (error) {
          console.error('Error uploading file:', error);
        //   setUploadError('Failed to upload file. Please try again.');
        }
      };
    return (
        <div>

            <form onSubmit={handleFileUpload}>
            <input 
                    type="file"
                    accept=".ppt,.pptx,.pdf"
                    ref={fileInputRef}
                    style={{ display: 'block', marginBottom: '10px' }}
                />
                <Button variant="contained" color="primary" type="submit">
                    Upload
                </Button>
            </form>
        </div>
    )
}
