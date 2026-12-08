/** Default market. US and other countries get their own rules later — never reuse GST or Indian payroll. */
export const DEFAULT_REGION = "IN" as const;
export const DEFAULT_CURRENCY = "INR" as const;

export type ToolRegion = "IN" | "US" | "GLOBAL";
