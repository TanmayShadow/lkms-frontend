import React, { useState } from 'react';
import {
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  Tab,
  Tabs,
  CircularProgress,
  Snackbar,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer
} from '@mui/material';
import { saveAs } from 'file-saver';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import * as XLSX from 'xlsx';
import { ApiRequestConfig } from '@/types/api.types';
import { useCookies } from 'react-cookie';
import apiService from '@/utils/apiService';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const FileUploader: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState<boolean | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');
  const [previewData, setPreviewData] = useState<any[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [excelFile, setExcelFile] = useState<File | undefined>(undefined);
  const [cookies] = useCookies();
  const token: string = cookies.token;

  const exportEmptyTemplate = (type:string='teacher') => {
    // Define columns with one empty row
    let excelData = [{}];
    if(type=='teacher'){
      excelData = [{
      teacher_name: '',
      teacher_email: '',
      teacher_phone: '',
      experience: '',
      img_blob: ''
    }];
  }
  else{
    excelData = [{
      email: '',
      name: '',
      roll_no: ''
    }];
  }
  
    // Create worksheet and workbook
    const ws = XLSX.utils.json_to_sheet(excelData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, `${type} Data`);
  
    // Save to file
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
  
    saveAs(data, `${type}_Data_Template.xlsx`);
  };
  

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    // Reset preview data when changing tabs
    setPreviewData([]);
    setHeaders([]);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    console.log("File",file);
    setExcelFile(file);
    if (!file) return;

    // Check file type
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    if (fileExtension !== 'xlsx' && fileExtension !== 'xls' && fileExtension !== 'csv') {
      showSnackbar('Please upload an Excel or CSV file', 'error');
      return;
    }

    setUploading(true);
    
    // Read the Excel file
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        // Check for required columns based on selected tab
        validateAndPreviewData(jsonData,file);
      } catch (error) {
        console.error('Error reading Excel file:', error);
        showSnackbar('Error reading file. Please check the format.', 'error');
        setUploading(false);
        setUploadSuccess(false);
      }
    };
    
    reader.onerror = () => {
      showSnackbar('Error reading file', 'error');
      setUploading(false);
      setUploadSuccess(false);
    };
    
    reader.readAsBinaryString(file);
  };

  const validateAndPreviewData = async (data: any[],file:any) => {
    if (data.length === 0) {
      showSnackbar('The uploaded file is empty', 'error');
      setUploading(false);
      setUploadSuccess(false);
      return;
    }

    // Get all headers from the first row
    const firstRow = data[0];
    const fileHeaders = Object.keys(firstRow);
    setHeaders(fileHeaders);

    // Check required fields based on selected tab
    let requiredFields: string[] = [];
    let success = true;
    let message = '';

    if (tabValue === 0) { // Teachers tab
      requiredFields = ['teacher_name', 'teacher_email', 'teacher_phone'];
      const hasRequiredFields = requiredFields.every(field => 
        fileHeaders.some(header => header.toLowerCase().includes(field.toLowerCase()))
      );
      
      if (!hasRequiredFields) {
        message = 'Teacher data must include name, email, and phone fields';
        success = false;
      }
      else if(file!=null || file!=undefined) {
        const formData = new FormData();
            formData.append('file', file);
            
            const token = cookies.token;
            const apiRequestConfig:ApiRequestConfig = {
              endpoint: 'api/organization/addTeachers',
                method: 'POST',
                headers: {
                  'X-Authorization': token || '',
                  'Content-Type': 'multipart/form-data',
                },
                body: formData
            };
            const response = await apiService(apiRequestConfig);
            
            if (!response.success) throw new Error('File upload failed');
      }
    } else { // Students tab
      requiredFields = ['email', 'name', 'roll_no'];
      const hasRequiredFields = requiredFields.every(field => 
        fileHeaders.some(header => header.toLowerCase().includes(field.toLowerCase()))
      );
      console.log(file);
      if (!hasRequiredFields) {
        message = 'Student data must include email, name, and roll number fields';
        success = false;
      }
      else if(file!=null || file!=undefined) {
        console.log(file);
        const formData = new FormData();
            formData.append('file', file);
            
            const token = cookies.token;
            const apiRequestConfig:ApiRequestConfig = {
              endpoint: 'api/organization/addStudents',
                method: 'POST',
                headers: {
                  'X-Authorization': token || '',
                  'Content-Type': 'multipart/form-data',
                },
                body: formData
            };
            const response = await apiService(apiRequestConfig);
            
            if (!response.success) throw new Error('File upload failed');
      }
    }

    // Set preview data (first 5 rows)
    setPreviewData(data.slice(0, 5));
    
    if (success) {
      // Simulate API call to upload data
      setTimeout(() => {
        showSnackbar('File uploaded successfully! Processing data...', 'success');
        setUploadSuccess(true);
        setUploading(false);
      }, 1500);
    } else {
      showSnackbar(message, 'error');
      setUploadSuccess(false);
      setUploading(false);
    }
  };

  const showSnackbar = (message: string, severity: 'success' | 'error') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Bulk Upload
      </Typography>
      
      <Paper sx={{ width: '100%', mt: 3 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          textColor="primary"
          indicatorColor="primary"
          aria-label="data upload tabs"
        >
          <Tab label="Upload Teachers" />
          <Tab label="Upload Students" />
        </Tabs>
        
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              Teacher Data Upload
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Upload an Excel file with teacher data. Required columns: teacher_name, teacher_email, teacher_phone.
              Optional columns: experience, img_blob (URL to profile image).
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Button
              variant="contained"
              component="label"
              startIcon={<CloudUploadIcon />}
              sx={{ py: 1.5, px: 3 }}
              disabled={uploading}
            >
              Select Excel File
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                hidden
                onChange={handleFileUpload}
              />
            </Button>
          </Box>
          
          {uploading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <CircularProgress />
            </Box>
          )}
          
          {!uploading && uploadSuccess === true && (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2 }}>
              <CheckCircleIcon color="success" sx={{ mr: 1 }} />
              <Typography color="success.main">File uploaded successfully!</Typography>
            </Box>
          )}
          
          {!uploading && uploadSuccess === false && (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2 }}>
              <ErrorIcon color="error" sx={{ mr: 1 }} />
              <Typography color="error">Upload failed. Please check the file format.</Typography>
            </Box>
          )}
          
          {/* Preview data table */}
          {previewData.length > 0 && (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom>
                Data Preview
              </Typography>
              <TableContainer sx={{ maxHeight: 300 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      {headers.map((header, index) => (
                        <TableCell key={index}>{header}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {previewData.map((row, rowIndex) => (
                      <TableRow key={rowIndex}>
                        {headers.map((header, cellIndex) => (
                          <TableCell key={cellIndex}>{row[header]}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Showing first 5 rows. Total rows: {previewData.length}+
              </Typography>
            </Box>
          )}
        </TabPanel>
        
        <TabPanel value={tabValue} index={1}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              Student Data Upload
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              Upload an Excel file with student data. Required columns: email, name, roll_no.
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Button
              variant="contained"
              component="label"
              startIcon={<CloudUploadIcon />}
              sx={{ py: 1.5, px: 3 }}
              disabled={uploading}
            >
              Select Excel File
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                hidden
                onChange={handleFileUpload}
              />
            </Button>
          </Box>
          
          {uploading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <CircularProgress />
            </Box>
          )}
          
          {!uploading && uploadSuccess === true && (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2 }}>
              <CheckCircleIcon color="success" sx={{ mr: 1 }} />
              <Typography color="success.main">File uploaded successfully!</Typography>
            </Box>
          )}
          
          {!uploading && uploadSuccess === false && (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2 }}>
              <ErrorIcon color="error" sx={{ mr: 1 }} />
              <Typography color="error">Upload failed. Please check the file format.</Typography>
            </Box>
          )}
          
          {/* Preview data table */}
          {previewData.length > 0 && (
            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" gutterBottom>
                Data Preview
              </Typography>
              <TableContainer sx={{ maxHeight: 300 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      {headers.map((header, index) => (
                        <TableCell key={index}>{header}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {previewData.map((row, rowIndex) => (
                      <TableRow key={rowIndex}>
                        {headers.map((header, cellIndex) => (
                          <TableCell key={cellIndex}>{row[header]}</TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Showing first 5 rows. Total rows: {previewData.length}+
              </Typography>
            </Box>
          )}
        </TabPanel>
      </Paper>

      <Paper sx={{ mt: 4, p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Excel Template Downloads
        </Typography>
        <Grid container spacing={3}>
          <Grid size={{xs:12, sm:6}}>
            <Button 
              variant="outlined" 
              fullWidth
              sx={{ py: 1.5 }}
              onClick={() => exportEmptyTemplate('teacher')}
            >
              Download Teacher Template
            </Button>
          </Grid>
          <Grid size={{xs:12, sm:6}}>
            <Button 
              variant="outlined" 
              fullWidth
              sx={{ py: 1.5 }}
              onClick={() => exportEmptyTemplate('student')}
            >
              Download Student Template
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity} sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default FileUploader;