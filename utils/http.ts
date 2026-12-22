import axios from 'axios';
import {getSession, signOut} from "next-auth/react";

export const http = axios.create({
    baseURL: process.env.NEXT_PUBLIC_WE_INVOICE_API_URL,
});

http.interceptors.request.use(async (request) => {
    // getSession() also refreshes the access token when it is about to expire (lib/session/auth.ts)
    const userSession = await getSession();
    if(!userSession) return request;

    // The refresh token is no longer valid: the user has to sign in again
    if (userSession.error === "RefreshTokenError") {
        await signOut();
        return Promise.reject({message: "Session expired. Please sign in again.", status: 401});
    }

    // @ts-ignore
    request.headers.Authorization = `Bearer ${userSession?.token}`;
    return request;
});

http.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const response = error?.response
        const data = response?.data
        if(!response){
            return Promise.reject(error);
        }else if (!response.ok) {
            // The API's own message first ("Too many failed sign-in attempts...", "Invalid user ID or password")
            const error = (data && data?.message) || data?.status?.message || response.statusText;

            if([401].includes(response.status)){
                signOut()
                return;
            }

            return Promise.reject({
                message: error,
                status: response.status,
                code: data?.status?.code || response.status,
                data: data?.data
            });
        }
    },
);

