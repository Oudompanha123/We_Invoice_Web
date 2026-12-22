import {Status} from "@/types/api";

export interface ProfileData {
    full_name: string;
    user_email: string;
    company_name: string;
    profile_picture: string;
    mobile_number: string;
    user_id: string;
}

export interface ProfileDataResponse {
    data : ProfileData,
    status: Status
}
