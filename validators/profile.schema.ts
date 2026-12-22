import { z } from "zod";

export const profileSchema = z.object({
    full_name: z.string().min(2, "full_name_min"),
    company_name: z.string().min(2, "company_name_min"),
    user_email: z.string().email("invalid_email"),
    mobile_number: z
        .string()
        .min(1, "mobile_required")
        .refine(val => /^0\d{8,9}$/.test(val), {
            message: "mobile_invalid",
        }),
    user_id: z.string().min(1, "user_id_required"),
});
