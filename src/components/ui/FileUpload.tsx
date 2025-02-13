import React, { useState, useRef, ChangeEvent, DragEvent } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  IconButton,
  useTheme,
  useMediaQuery,
  styled,
  alpha
} from '@mui/material';
import { Upload as UploadIcon, Close as CloseIcon } from '@mui/icons-material';

import upload from "../../assets/upload.png";

interface FileUploadProps {
  maxSize?: number;
  onFileSelect?: (file: File | null) => void;
  acceptedTypes?: string[];
  sx?: object;
}

interface FileError {
  message: string;
  type: 'size' | 'type' | 'generic';
}

const UploadContainer = styled(Paper)(({ theme }) => ({
  border: `4px dashed ${theme.palette.divider}`,
  borderRadius: theme.shape.borderRadius,
  padding: theme.spacing(3),
  cursor: 'pointer',
  transition: theme.transitions.create(['border-color', 'background-color']),
  '&:hover': {
    borderColor: theme.palette.text.secondary,
  },
  minHeight: 120,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  [theme.breakpoints.up('md')]: {
    minHeight: 160,
    padding: theme.spacing(4),
  },
  width:"70vw",
  marginLeft:"-10px",
  paddingRight:"50px",
  paddingLeft:"50px"
}));

const FileUpload: React.FC<FileUploadProps> = ({
  maxSize = 50 * 1024 * 1024, // 50MB default
  onFileSelect,
  sx = {},
}) => {
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<FileError | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const ACCEPTED_TYPES = ['application/pdf','application/vnd.ms-powerpoint','application/vnd.openxmlformats-officedocument.presentationml.presentation'];
  const accepted_type = ['ppt','pdf','pptx']; 
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateFile = (file: File): boolean => {
    if (file.size > maxSize) {
      setError({
        message: `File size exceeds ${formatFileSize(maxSize)} limit`,
        type: 'size',
      });
      return false;
    }

    console.log("File Type : ",file.type);
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError({
        message: `File type not supported. Accepted types: ${ACCEPTED_TYPES.join(', ')}`,
        type: 'type',
      });
      return false;
    }

    setError(null);
    return true;
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>): void => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>): void => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>): void => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>): void => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && validateFile(droppedFile)) {
      setFile(droppedFile);
      onFileSelect?.(droppedFile);
    }
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>): void => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && validateFile(selectedFile)) {
      setFile(selectedFile);
      onFileSelect?.(selectedFile);
    }
  };

  const handleRemoveFile = (): void => {
    setFile(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onFileSelect?.(null);
  };

  return (
    <Box sx={{ width: '100%', ...sx }}>
      <UploadContainer
        elevation={0}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        sx={{
          borderColor: "rgb(29, 29, 29, 87%)",
          bgcolor: isDragging 
            ? alpha(theme.palette.primary.main, 0.05)
            : error
              ? alpha(theme.palette.error.main, 0.05)
              : undefined,
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          hidden
          onChange={handleFileSelect}
          accept={ACCEPTED_TYPES.join(',')}
        />
        
        <Box sx={{ textAlign: 'center' }}>
          {/* <UploadIcon
            sx={{
              fontSize: isMobile ? 32 : 46,
              mb: 2,
              color: isDragging 
                ? theme.palette.primary.main
                : theme.palette.text.secondary,
            }} */}
            <img src={upload} width={isMobile?"40%":"20%"}/>
          {/* /> */}
          
          {file ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: "center" }}>
              <Box sx={{ maxWidth: isMobile ? "90vw" : "80vw", overflow: 'hidden' }}>
                <Typography 
                  variant="body2" 
                  noWrap 
                  component="span"
                >
                  {isMobile && file.name.length>18?file.name.substring(0,14)+"...":file.name}
                </Typography>
                <Typography 
                  variant="caption" 
                  color="text.secondary" 
                  component="span"
                  sx={{ ml: 1 }}
                >
                    <br/>
                  ({formatFileSize(file.size)})
                </Typography>
              </Box>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveFile();
                }}
                aria-label="Remove file"
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          ) : (
            <>
              <Typography variant="body1" gutterBottom>
                <Box component="span" sx={{ fontWeight: 'medium', textDecoration: 'underline', }}>
                  Click to upload
                </Box>
                {' '}or drag and drop
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Maximum file size: {formatFileSize(maxSize)}
                {ACCEPTED_TYPES.length > 0 && (
                  <Box component="span" sx={{ display: 'block', mt: 0.5 }}>
                    Accepted types: {accepted_type.join(', ')}
                  </Box>
                )}
              </Typography>
            </>
          )}
          
          {error && (
            <Typography 
              variant="caption" 
              color="error" 
              sx={{ display: 'block', mt: 1 }}
            >
              {error.message}
            </Typography>
          )}
        </Box>
      </UploadContainer>
    </Box>
  );
};

export default FileUpload;