import { http } from "@/utils/http";
import {ProfileDataResponse} from "@/types/myprofile";
import {API_ENDPOINTS} from "@/utils/endpoints";
import {generateRequestId} from "@/utils/request-id-generator";

export interface changePassword {
    old_password: string,
    new_password: string,
    confirm_password: string;
}

const getProfile = async (): Promise<ProfileDataResponse> => {
    const {data} = await http.get(API_ENDPOINTS.PROFILE.GET.url, {
        headers: {
            'X-Api-Id': API_ENDPOINTS.PROFILE.GET.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.PROFILE.GET.id),
        }
    });
    return data;
}

const updateProfile = async (data: FormData) => {
    return await http.patch(API_ENDPOINTS.PROFILE.UPDATE.url, data,{
        headers: {
            'X-Api-Id': API_ENDPOINTS.PROFILE.UPDATE.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.PROFILE.UPDATE.id),
        }
    });
}

const changePassword = async (data: changePassword)=>{
    return await http.patch(API_ENDPOINTS.PROFILE.CHANGE_PASSWORD.url, data, {
        headers: {
            'X-Api-Id': API_ENDPOINTS.PROFILE.CHANGE_PASSWORD.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.PROFILE.CHANGE_PASSWORD.id),
        }
    });
}

export const profileService ={
    getProfile,
    updateProfile,
    changePassword,
};

export default profileService;
