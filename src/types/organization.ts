// types/organization.ts
export interface Organization {
    org_name: string;
    org_code: string;
    domain_email_suffix: string;
    admin_email: string;
    is_verified: boolean;
    contact_number: string;
    address: string;
    created_at: Date;
    verified_at: Date | null;
    logo_url: string;
    org_type: string;
    created_by_user_email: string;
    org_status: 'active' | 'pending' | 'suspended' | 'deleted';
    org_subscription: 'free' | 'basic' | 'standard' | 'premium' | 'enterprise';
    org_plan_expiry: Date;
    allow_external_emails: boolean;
  }
  
  export const orgTypeOptions = [
    { value: 'corporation', label: 'Corporation' },
    { value: 'educational', label: 'Educational Institution' },
    { value: 'nonprofit', label: 'Non-Profit Organization' },
    { value: 'government', label: 'Government Agency' },
    { value: 'healthcare', label: 'Healthcare Provider' },
    { value: 'startup', label: 'Startup' },
    { value: 'other', label: 'Other' },
  ];