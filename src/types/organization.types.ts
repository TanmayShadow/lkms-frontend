// types/organization.ts
export interface Organization {
    org_id: string;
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
    org_status: 'active' | 'pending' | 'banned';
    org_subscription: 'free' | 'premium';
    org_plan_expiry: Date;
    allow_external_emails: boolean;
  }
  
  export const orgTypeOptions = [
    { value: 'college', label: 'College/University' },
    { value: 'school', label: 'School' },
    { value: 'coaching', label: 'Coaching Center' },
    { value: 'company', label: 'Company' },
    { value: 'nonprofit', label: 'Non-Profit Organization' },
    { value: 'government', label: 'Government Agency' },
    { value: 'other', label: 'Other' },
  ];