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
                // http(s) URL with optional port, path and query (e.g. http://localhost:8080/hook);
                // without a scheme https:// is assumed. The API checks it again.
                /^(https?:\/\/)?[^\s/?#:]+(:\d{1,5})?([/?#]\S*)?$/i.test(val.trim()),
            {
                message: "invalid_api_endpoint",
            }
        ),
    // KHQR generated on invoices when the ERP sends none
    bakongAccountId: z
        .string()
        .max(32, "At most 32 characters")
        .optional()
        .refine((v) => !v || /^[A-Za-z0-9._-]{1,30}@[A-Za-z0-9._-]{1,30}$/.test(v.trim()),
            {message: "Use the Bakong account ID, e.g. yourname@ppcb"}),
    khqrMerchantId: z.string().max(32, "At most 32 characters")
        .regex(/^[\x20-\x7E]*$/, "English letters and digits only").optional(),
    khqrAcquiringBank: z.string().max(32, "At most 32 characters")
        .regex(/^[\x20-\x7E]*$/, "English letters only").optional(),
    khqrCity: z.string().max(15, "At most 15 characters")
        .regex(/^[\x20-\x7E]*$/, "English letters only").optional(),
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
