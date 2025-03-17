import React, { ChangeEvent, useRef, useState } from 'react';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

interface FileUploadProps {
  onFileSelect?: (file: File | null) => void;
  acceptedTypes?: string[];
  sx?: object;
}

export default function UploadButton({onFileSelect,acceptedTypes,sx}: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const ACCEPTED_TYPES = ['application/pdf','application/vnd.ms-powerpoint','application/vnd.openxmlformats-officedocument.presentationml.presentation'];
  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>): void => {
      const selectedFile = e.target.files?.[0];
      if (selectedFile) {
        setFile(selectedFile);
        onFileSelect?.(selectedFile);
      }
    };
    const handleClick = () => {
      fileInputRef.current?.click();
    };
    
  return (
    <Button variant="contained"
    color="primary"
    startIcon={<CloudUploadIcon />}
    sx={{ margin: 2, padding: '10px 20px' }}
    onClick={handleClick}>
      Upload File
      <input 
            type="file" 
            hidden 
            onChange={handleFileSelect} 
            accept={acceptedTypes!=undefined && acceptedTypes!=null ?acceptedTypes.join(','):ACCEPTED_TYPES.join(',')}
            ref={fileInputRef}/>
    </Button>
  );
}