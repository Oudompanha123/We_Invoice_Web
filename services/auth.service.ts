import {AuthRequest} from "@/types/auth";
import { http } from "@/utils/http";
import {API_ENDPOINTS} from "@/utils/endpoints";
import {generateRequestId} from "@/utils/request-id-generator";

/**
 * Runs on the Next.js server (next-auth authorize), so the API would see this server's
 * address for every user. clientIp is the browser's address, sent as X-Forwarded-For so the
 * API can rate-limit failed sign-ins per user; the API believes it only from trusted proxies.
 */
const login = async (data: AuthRequest, clientIp?: string) => {
    return http.post(API_ENDPOINTS.AUTH.LOGIN.url, data, {
        headers: {
            'X-Api-Id': API_ENDPOINTS.AUTH.LOGIN.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.AUTH.LOGIN.id),
            ...(clientIp ? { 'X-Forwarded-For': clientIp } : {}),
        }
    })
}

export const authService = {
    login,
}

export default authService;
