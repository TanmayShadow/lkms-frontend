// types/organization.ts
export interface Organization {
    orgName: string;
    orgCode: string;
    domainEmailSuffix: string;
    adminEmail: string;
    isVerified: boolean;
    contactNumber: string;
    address: string;
    createdAt: Date;
    verifiedAt: Date | null;
    logoUrl: string;
    orgType: string;
    createdByUserEmail: string;
    orgStatus: 'active' | 'pending' | 'suspended' | 'deleted';
    orgSubscription: 'free' | 'basic' | 'standard' | 'premium' | 'enterprise' | 'demo';
    orgPlanExpiry: Date;
    allowExternalEmails: boolean;
  }
  
  export const orgTypeOptions = [
    { value: 'college', label: 'College/University' },
    { value: 'school', label: 'School' },
    { value: 'coaching', label: 'Coaching Center' },
    { value: 'other', label: 'Other' },
  ];