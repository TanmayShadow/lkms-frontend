// components/ContactDetailsForm.tsx
import React from 'react';
import {
  Grid,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import { Organization } from '../../../types/organization.types';

interface ContactDetailsFormProps {
  orgData: Organization;
  onChange: (field: keyof Organization, value: any) => void;
}

const ContactDetailsForm: React.FC<ContactDetailsFormProps> = ({ orgData, onChange }) => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6">Contact Information</Typography>
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          fullWidth
          label="Contact Number"
          value={orgData.contact_number}
          onChange={(e) => onChange('contact_number', e.target.value)}
          helperText="Admin or helpdesk number for support"
          placeholder="Optional"
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <TextField
          required
          fullWidth
          type="email"
          label="Created By (Email)"
          value={orgData.created_by_user_email}
          onChange={(e) => onChange('created_by_user_email', e.target.value)}
          helperText="Email of person registering the organization"
        />
      </Grid>

      <Grid item xs={12}>
        <TextField
          fullWidth
          multiline
          rows={4}
          label="Physical Address"
          value={orgData.address}
          onChange={(e) => onChange('address', e.target.value)}
          helperText="Full address of the organization (optional)"
          placeholder="Optional"
        />
      </Grid>

      <Grid item xs={12}>
        <FormControlLabel
          control={
            <Checkbox
              checked={orgData.allow_external_emails}
              onChange={(e) => onChange('allow_external_emails', e.target.checked)}
            />
          }
          label="Allow external emails (non-organization domain) in classrooms if enabled by admin"
        />
      </Grid>
    </Grid>
  );
};

export default ContactDetailsForm;