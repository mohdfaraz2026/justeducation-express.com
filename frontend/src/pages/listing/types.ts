// Basic college information interface
export interface BasicInfo {
    name: string;
    shortName: string;
    location: string;
    latitude: string;
    longitude: string;
    established: string;
    students: string;
    rating: string;
    stream: string;
    type: string;
    description: string;
    image: string;
    heroBackground: string;
}

// Contact information interface
export interface ContactInfo {
    phone: string;
    email: string;
    website: string;
}

// Address information interface
export interface AddressInfo {
    collegeAddress: string;
    officeAddress: string;
    officePhone: string;
    officeFax: string;
    officeEmail: string;
    officeWebsite: string;
}

// Quick facts interface
export interface QuickFacts {
    type: string;
    gender: string;
    programs: string;
    academicSession: string;
    medium: string;
    campusType: string;
    campusSize: string;
    studentTeacherRatio: string;
}

// Hostel information interface
export interface HostelInfo {
    gender: string;
    location: string;
    feeType: string;
    roomType: string;
    semester1Fee: string;
    semester2Fee: string;
    messCharges: string;
    securityFee: string;
}

// Program interface
export interface Program {
    name: string;
    views: string;
    interest: string;
    fees: string;
    eligibility: string;
    applicationDate: string;
}

// Media gallery item interface
export interface MediaItem {
    type: 'image' | 'video';
    src: string;
    alt: string;
    thumbnail?: string;
}

// Rankings interface
export interface Rankings {
    worldRank: string;
    indiaRank: string;
}

// Study options interface
export interface StudyOptions {
    online: boolean;
    partTime: boolean;
    fullTime: boolean;
}

// Features interface
export interface Features {
    featured: boolean;
    scholarship: boolean;
    approvedBy: string;
}

// Food details interface
export interface FoodDetails {
    vegetarian: boolean;
    nonVegetarian: boolean;
    description: string;
}

// Complete college form data interface
export interface CollegeFormData {
    basicInfo: BasicInfo;
    contact: ContactInfo;
    address: AddressInfo;
    admissionProcess: string[];
    eligibility: string[];
    facilities: string[];
    quickFacts: QuickFacts;
    languages: string[];
    foodDetails: FoodDetails;
    rankings: Rankings;
    studyOptions: StudyOptions;
    features: Features;
    mediaGallery: MediaItem[];
    hostel: HostelInfo;
    programs: Program[];
}
