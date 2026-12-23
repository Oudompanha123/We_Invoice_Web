import {AuthRequest} from "@/types/auth";
import { http } from "@/utils/http";
import {API_ENDPOINTS} from "@/utils/endpoints";
import {generateRequestId} from "@/utils/request-id-generator";

/**
 * Runs on the Next.js server (next-auth authorize), so the API would see this server's
 * address for every user. clientIp is the browser's address, sent as X-Forwarded-For so the
 * API can rate-limit failed sign-ins per user; the API believes it only from trusted proxies.
 * On hosts that call from changing addresses (Vercel), WE_INVOICE_PROXY_SECRET (server-only, the
 * API's LOGIN_PROXY_SECRET) vouches for X-WeInvoice-Client-IP instead.
 */
const login = async (data: AuthRequest, clientIp?: string) => {
    const proxySecret = process.env.WE_INVOICE_PROXY_SECRET;
    return http.post(API_ENDPOINTS.AUTH.LOGIN.url, data, {
        headers: {
            'X-Api-Id': API_ENDPOINTS.AUTH.LOGIN.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.AUTH.LOGIN.id),
            ...(clientIp ? { 'X-Forwarded-For': clientIp } : {}),
            ...(clientIp && proxySecret
                ? { 'X-WeInvoice-Client-IP': clientIp, 'X-WeInvoice-Proxy-Secret': proxySecret }
                : {}),
        }
    })
}

export const authService = {
    login,
}

export default authService;
