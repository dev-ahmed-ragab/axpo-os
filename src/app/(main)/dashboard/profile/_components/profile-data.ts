interface PersonReference {
  name: string;
  role: string;
  initials: string;
}

export interface ProfileDocument {
  id: string;
  name: string;
  category: string;
  updatedAt: string;
  status: "Signed" | "Current";
  isRestricted: boolean;
}

export interface ProfileRecord {
  name: string;
  preferredName: string;
  legalName: string;
  pronouns: string;
  initials: string;
  avatar: string;
  engagementStatus: "Active";
  jobTitle: string;
  jobLevel: string;
  department: string;
  team: string;
  currentProject: string;
  workEmail: string;
  personalEmail: string;
  workPhone: string;
  workplace: string;
  timeZone: string;
  contractorId: string;
  startDate: string;
  engagementLength: string;
  employmentType: string;
  weeklyHours: string;
  schedule: string;
  contractingEntity: string;
  noticePeriod: string;
  dateOfBirth: string;
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
  manager: PersonReference;
  bio: string;
  leavePolicy: string;
  annualLeaveAllowance: string;
  remainingLeave: string;
  carriedOverLeave: string;
  usedLeave: string;
  scheduledLeave: string;
  pendingLeaveRequests: string;
  leaveYear: string;
  nextLeave: string;
  lastWorkingDay: string;
  updatedBy: string;
  updatedAt: string;
  documents: ProfileDocument[];
}

export const profile: ProfileRecord = {
  name: "Ahmed Ragab",
  preferredName: "Ahmed",
  legalName: "Ahmed Ragab",
  pronouns: "He / him",
  initials: "AR",
  avatar: "https://github.com/dev-ahmed-ragab.png",
  engagementStatus: "Active",
  jobTitle: "Lead Full-Stack Architect",
  jobLevel: "Lead / Staff",
  department: "Engineering & Cloud Platforms",
  team: "Core Systems",
  currentProject: "AxpoOS Enterprise Platform",
  workEmail: "ahmed.ragab@axpo-os.dev",
  personalEmail: "ahmed@ragab.dev",
  workPhone: "+20 (100) 000-0000",
  workplace: "Remote",
  timeZone: "UTC+2",
  contractorId: "AXPO-001",
  startDate: "January 15, 2024",
  engagementLength: "2+ years",
  employmentType: "Permanent / Staff",
  weeklyHours: "40 hours",
  schedule: "Monday–Friday · 9:00 AM–5:00 PM",
  contractingEntity: "AxpoOS Technologies",
  noticePeriod: "30 days",
  dateOfBirth: "January 1, 1998",
  address: "Cairo, Egypt",
  emergencyContact: "Operations Center",
  emergencyPhone: "+20 (100) 000-0001",
  manager: {
    name: "Executive Council",
    role: "Engineering Leadership",
    initials: "EC",
  },
  bio: "Ahmed is a Lead Full-Stack Architect specializing in high-performance enterprise platforms, B2B SaaS architecture, Next.js, and modern cloud operating systems. He engineers scalable, resilient software architectures that transform complex multi-tenant workflows into intuitive, unified digital command centers.",
  leavePolicy: "Executive leave allowance",
  annualLeaveAllowance: "30 days",
  remainingLeave: "24 days",
  carriedOverLeave: "5 days",
  usedLeave: "6 days",
  scheduledLeave: "5 days",
  pendingLeaveRequests: "0",
  leaveYear: "January 1–December 31, 2026",
  nextLeave: "September 15–20, 2026",
  lastWorkingDay: "Continuous",
  updatedBy: "Ahmed Ragab",
  updatedAt: "November 16, 2026",
  documents: [
    {
      id: "doc-1",
      name: "Architecture & Security Protocol",
      category: "Governance",
      updatedAt: "Jan 15, 2026",
      status: "Signed",
      isRestricted: false,
    },
    {
      id: "doc-2",
      name: "Enterprise SLA & Non-Disclosure Agreement",
      category: "Compliance",
      updatedAt: "Jan 15, 2026",
      status: "Signed",
      isRestricted: true,
    },
    {
      id: "doc-3",
      name: "Cloud Infrastructure Policy Acknowledgement",
      category: "Policy",
      updatedAt: "Mar 10, 2026",
      status: "Current",
      isRestricted: false,
    },
  ],
};
