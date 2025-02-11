import React from 'react';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

export default function UploadButton() {
  return (
    <Button variant="contained"
    color="secondary"
    startIcon={<CloudUploadIcon />}
    sx={{ margin: 2, padding: '10px 20px' }}>
      Upload File
      <input type="file" hidden />
    </Button>
  );
}