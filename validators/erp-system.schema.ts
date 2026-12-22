import { z } from "zod";

export const erpSystemSchema = z.object({
    vatTin: z.string().min(1, "vat_tin_required"),
    systemName: z.string().min(1, "system_name_required"),
    companyName: z
        .string()
        .min(2, "company_name_required")
        .max(100, "company_name_too_long")
        .regex(/^[a-zA-Z0-9\s.,()\-&]+$/, "invalid_company_name"),
    apiEndpoint: z
        .string()
        .optional()
        .refine(
            (val) =>
                !val ||
                /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(val),
            {
                message: "invalid_api_endpoint",
            }
        ),
});

const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,}$/;

export const createErpSystemSchema = erpSystemSchema.extend({
    userId: z
        .string()
        .min(1, "user_id_required")
        .max(100, "user_id_too_long"),
    password: z
        .string()
        .regex(
            strongPasswordRegex,
            "invalid_password"
        ),
});
