export interface ProjectMediaItem {
  label: string;
  src: string;
  type: 'image' | 'video';
  caption?: string;
  width?: number;
  height?: number;
  /** When true, inverts the image for white-on-dark blueprint rendering inside #09090B container */
  blueprintInvert?: boolean;
  /** Optional 90/-90 degree rotation inside compact landscape card evidence strip */
  cardRotate?: 90 | -90;
}

export interface CaseStudySpecItem {
  stage: string;
  detail: string;
}

export interface CaseStudyTestRow {
  condition: string;
  reading: string;
  outcome: string;
}

export interface CaseStudyResourceItem {
  category: string;
  item: string;
  specOrCost: string;
}

export interface ProjectCaseStudy {
  courseOrCode?: string;
  dimensionsOrSpec?: string;
  scopeTitle?: string;
  architecture?: CaseStudySpecItem[];
  testResults?: {
    title: string;
    columns: [string, string, string];
    rows: CaseStudyTestRow[];
  };
  resources?: {
    totalCost?: string;
    items: CaseStudyResourceItem[];
  };
  obstacles?: CaseStudySpecItem[];
}

export interface Project {
  id: string;
  title: string;
  category: 'Hardware & IoT' | 'Analog Electronics' | 'IoT & Web Platforms';
  badge: string;
  stack: string[];
  summary: string;
  highlights?: string[];
  caseStudy?: ProjectCaseStudy;
  liveLink?: string;
  githubUrl?: string;
  githubLink?: string;
  image?: string;
  media?: ProjectMediaItem[];
  iconName: string;
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  date: string;
  topic?: string;
  badge: string;
  highlightPill?: string;
  awardPhoto?: string;
  awardPhotoCaption?: string;
  linkedInPostUrl?: string;
  nominationPdfUrl?: string;
  nominationPdfTitle?: string;
  nominationDownloadName?: string;
  certificateKey?: string;
  certificateImage?: string;
  certificateUrl?: string;
  certificateTitle?: string;
  summary: string;
}

export interface AcademicRecord {
  degree: string;
  institution: string;
  location: string;
  durationOrStatus: string;
  scores: {
    label: string;
    value: string;
    highlight?: boolean;
  }[];
  details?: string[];
}

export interface InternshipRepo {
  label: string;
  url: string;
  wokwiUrl?: string;
  language?: string;
  description: string;
}

export interface InternshipRecord {
  role: string;
  organization: string;
  location: string;
  period: string;
  internId: string;
  status: string;
  recognitions: string[];
  remarks: string;
  certificateImage: string;
  repos?: InternshipRepo[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  periodOrDate: string;
  scoreOrDetails?: string;
  credentialId?: string;
  credentialLabel?: string;
  certificateImage?: string;
  pdfUrl?: string;
  certificateUrl?: string;
  breakdown?: {
    label: string;
    value: string;
  }[];
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    icon?: string;
  }[];
}
