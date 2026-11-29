export type ComplianceFramework = "SOC 2 Type II" | "ISO 27001" | "GDPR" | "HIPAA";
export type SecurityEnvironment = "Production" | "Edge WAF" | "Internal IAM" | "Database Vault";
export type DefenseNodeStatus = "Protected" | "Alert" | "Scanning" | "Mitigated";

export interface SecurityDefenseNode {
  id: string;
  name: string;
  environment: SecurityEnvironment;
  framework: ComplianceFramework;
  status: DefenseNodeStatus;
  blockedRequests: number;
  latencyMs: number;
  region: string;
  notes?: string;
}

export type IncidentSeverity = "Critical" | "High" | "Medium";

export interface SecurityIncident {
  id: string;
  title: string;
  cveOrRule: string;
  sourceIp: string;
  targetNode: string;
  severity: IncidentSeverity;
  detectedAt: string;
  mitigated?: boolean;
}

export interface ComplianceSummaryItem {
  framework: ComplianceFramework;
  controlsPassed: number;
  controlsTotal: number;
  status: "Verified" | "In Review";
}

export const securityDefenseNodes: SecurityDefenseNode[] = [
  {
    id: "NODE-01",
    name: "Edge WAF Gateway US-East",
    environment: "Edge WAF",
    framework: "SOC 2 Type II",
    status: "Protected",
    blockedRequests: 5420,
    latencyMs: 12,
    region: "us-east-1",
    notes: "OWASP CRS 4.0 active",
  },
  {
    id: "NODE-02",
    name: "Edge WAF Gateway EU-Central",
    environment: "Edge WAF",
    framework: "GDPR",
    status: "Alert",
    blockedRequests: 3890,
    latencyMs: 18,
    region: "eu-central-1",
    notes: "Elevated credential-stuffing burst detected",
  },
  {
    id: "NODE-03",
    name: "DDoS Anycast Scrubbing",
    environment: "Edge WAF",
    framework: "ISO 27001",
    status: "Mitigated",
    blockedRequests: 4120,
    latencyMs: 9,
    region: "global-edge",
    notes: "L7 volumetric spike mitigated automatically",
  },
  {
    id: "NODE-04",
    name: "Core API Cluster",
    environment: "Production",
    framework: "SOC 2 Type II",
    status: "Protected",
    blockedRequests: 640,
    latencyMs: 24,
    region: "us-east-1",
  },
  {
    id: "NODE-05",
    name: "Payment Settlement Gateway",
    environment: "Production",
    framework: "ISO 27001",
    status: "Protected",
    blockedRequests: 315,
    latencyMs: 29,
    region: "us-east-1",
  },
  {
    id: "NODE-06",
    name: "Telemetry Ingestion Mesh",
    environment: "Production",
    framework: "HIPAA",
    status: "Scanning",
    blockedRequests: 148,
    latencyMs: 31,
    region: "eu-central-1",
    notes: "Automated container image vulnerability scan",
  },
  {
    id: "NODE-07",
    name: "Zero-Trust SSO & SAML IdP",
    environment: "Internal IAM",
    framework: "SOC 2 Type II",
    status: "Protected",
    blockedRequests: 112,
    latencyMs: 14,
    region: "global-iam",
  },
  {
    id: "NODE-08",
    name: "Privileged Access Bastion",
    environment: "Internal IAM",
    framework: "ISO 27001",
    status: "Alert",
    blockedRequests: 74,
    latencyMs: 19,
    region: "us-east-1",
    notes: "Unusual SSH key rotation attempt flagged",
  },
  {
    id: "NODE-09",
    name: "Service Account Token Broker",
    environment: "Internal IAM",
    framework: "GDPR",
    status: "Protected",
    blockedRequests: 38,
    latencyMs: 11,
    region: "eu-central-1",
  },
  {
    id: "NODE-10",
    name: "Primary KMS Encryption Vault",
    environment: "Database Vault",
    framework: "HIPAA",
    status: "Protected",
    blockedRequests: 24,
    latencyMs: 8,
    region: "us-east-1",
  },
  {
    id: "NODE-11",
    name: "PII Tokenization Store",
    environment: "Database Vault",
    framework: "GDPR",
    status: "Scanning",
    blockedRequests: 19,
    latencyMs: 15,
    region: "eu-central-1",
    notes: "Quarterly key rotation audit in progress",
  },
  {
    id: "NODE-12",
    name: "Immutable Audit Log Archive",
    environment: "Database Vault",
    framework: "SOC 2 Type II",
    status: "Mitigated",
    blockedRequests: 20,
    latencyMs: 10,
    region: "us-east-1",
  },
];

export const initialSecurityIncidents: SecurityIncident[] = [
  {
    id: "INC-501",
    title: "Credential Stuffing Burst",
    cveOrRule: "WAF-AUTH-409",
    sourceIp: "185.220.101.44",
    targetNode: "Edge WAF Gateway EU-Central",
    severity: "Critical",
    detectedAt: "6 min ago",
  },
  {
    id: "INC-502",
    title: "Unauthorized Bastion SSH Probe",
    cveOrRule: "IAM-SSH-212",
    sourceIp: "91.214.124.18",
    targetNode: "Privileged Access Bastion",
    severity: "High",
    detectedAt: "19 min ago",
  },
  {
    id: "INC-503",
    title: "OpenSSL Dependency Advisory",
    cveOrRule: "CVE-2026-3184",
    sourceIp: "Internal Registry",
    targetNode: "Telemetry Ingestion Mesh",
    severity: "Medium",
    detectedAt: "41 min ago",
  },
];

export const complianceSummaries: ComplianceSummaryItem[] = [
  { framework: "SOC 2 Type II", controlsPassed: 48, controlsTotal: 48, status: "Verified" },
  { framework: "ISO 27001", controlsPassed: 39, controlsTotal: 40, status: "In Review" },
  { framework: "GDPR", controlsPassed: 29, controlsTotal: 30, status: "In Review" },
  { framework: "HIPAA", controlsPassed: 26, controlsTotal: 27, status: "In Review" },
];
