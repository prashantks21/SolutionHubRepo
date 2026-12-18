export type ServiceIconKey =
  | 'shield-check'
  | 'compass'
  | 'drafting-compass'
  | 'building-2'
  | 'network';

export interface ServiceCategory {
  id: string;
  code: string;
  title: string;
  summary: string;
  icon: ServiceIconKey;
  items: string[];
}

export type ProjectStatus = 'ongoing' | 'completed';
export type ProjectPhase = 'ongoing' | 'phase4-2021-2023' | 'phase4-2022-2024';

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  status: ProjectStatus;
  phase: ProjectPhase;
  phaseLabel: string;
  corridor?: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: 'users' | 'clock' | 'shield' | 'file-check' | 'handshake';
  hasHmelAccent?: boolean;
}

export interface CmsContent {
  services: ServiceCategory[];
  projects: ProjectItem[];
  updatedAt: string;
}

export interface EnquiryRecord {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  serviceInterest: string;
  projectLocation: string;
  message: string;
  attachmentName?: string;
  attachmentSizeBytes?: number;
  createdAt: string;
  recipientEmail: string;
}
