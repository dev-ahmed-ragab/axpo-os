import z from "zod";

export const departmentOptions = [
  "Engineering",
  "Product",
  "Marketing",
  "Sales",
  "Operations",
  "Human Resources",
] as const;

export const statusOptions = ["Active", "On Leave", "Probation", "Remote"] as const;

export const employmentTypeOptions = ["Full-time", "Contract", "Part-time"] as const;

export const employeeSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  avatar: z.string().optional(),
  department: z.enum(departmentOptions),
  role: z.string(),
  status: z.enum(statusOptions),
  employmentType: z.enum(employmentTypeOptions),
  salary: z.string(),
  joinDate: z.string(),
  performanceScore: z.number().min(0).max(100),
});

export const employeesSchema = z.array(employeeSchema);

export type EmployeeRow = z.infer<typeof employeeSchema>;
export type DepartmentType = (typeof departmentOptions)[number];
export type EmployeeStatusType = (typeof statusOptions)[number];
export type EmploymentType = (typeof employmentTypeOptions)[number];
