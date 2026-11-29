import { z } from "zod";

export const auditSeverityOptions = ["critical", "high", "medium", "low"] as const;
export const auditStatusOptions = ["blocked", "mitigated", "investigating", "verified"] as const;

export const securityAuditSchema = z.object({
  id: z.string(),
  eventName: z.string(),
  actorOrIp: z.string(),
  targetResource: z.string(),
  framework: z.string(),
  severity: z.enum(auditSeverityOptions),
  status: z.enum(auditStatusOptions),
  timestamp: z.string(),
  details: z.string().optional(),
});

export const securityAuditsSchema = z.array(securityAuditSchema);

export type SecurityAuditRow = z.infer<typeof securityAuditSchema>;
export type AuditSeverity = (typeof auditSeverityOptions)[number];
export type AuditStatus = (typeof auditStatusOptions)[number];
