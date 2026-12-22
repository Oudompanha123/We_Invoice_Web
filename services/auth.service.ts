import {AuthRequest} from "@/types/auth";
import { http } from "@/utils/http";
import {API_ENDPOINTS} from "@/utils/endpoints";
import {generateRequestId} from "@/utils/request-id-generator";

const login = async (data: AuthRequest) => {
    return http.post(API_ENDPOINTS.AUTH.LOGIN.url, data, {
        headers: {
            'X-Api-Id': API_ENDPOINTS.AUTH.LOGIN.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.AUTH.LOGIN.id),
        }
    })
}

export const authService = {
    login,
}

export default authService;
