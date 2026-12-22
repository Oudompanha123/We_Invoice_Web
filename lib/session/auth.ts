import CredentialsProvider from "next-auth/providers/credentials"
import NextAuth, {NextAuthOptions, Session, User} from "next-auth";
import {JWT} from "next-auth/jwt";
import authService from "@/services/auth.service";
import {AuthRequest} from "@/types/auth";
import {API_ENDPOINTS} from "@/utils/endpoints";

/** Refresh this many seconds before the access token expires, so no request goes out with an expired one. */
const REFRESH_MARGIN_SECONDS = 60;

export const REFRESH_TOKEN_ERROR = "RefreshTokenError";

/** Claims of a JWT, without verifying it (the API verifies every request). */
const decodeClaims = (token?: string): Record<string, any> => {
    const payload = token?.split(".")?.at(1);
    if (!payload) return {};
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(Buffer.from(base64, "base64").toString("utf8"));
};

interface TokenData {
    access_token: string;
    refresh_token?: string;
    expires_in?: number;
}

const withTokens = (token: JWT, data: TokenData): JWT => {
    const claims = decodeClaims(data.access_token);
    return {
        ...token,
        token: data.access_token,
        refreshToken: data.refresh_token ?? token.refreshToken,
        accessTokenExpires: claims.exp ?? Math.floor(Date.now() / 1000) + (data.expires_in ?? 0),
        error: undefined,
    };
};

/** Gets a new access token from the API with the refresh token. Runs on the Next.js server. */
const refreshAccessToken = async (token: JWT): Promise<JWT> => {
    if (!token.refreshToken) return {...token, error: REFRESH_TOKEN_ERROR};
    try {
        const response = await fetch(
            `${process.env.NEXT_PUBLIC_WE_INVOICE_API_URL}${API_ENDPOINTS.AUTH.REFRESH.url}`,
            {
                method: "POST",
                headers: {"Content-Type": "application/json", "X-Api-Id": API_ENDPOINTS.AUTH.REFRESH.id},
                body: JSON.stringify({refresh_token: token.refreshToken}),
                cache: "no-store",
            });
        const body = await response.json().catch(() => null);
        if (response.ok && body?.data?.access_token) {
            return withTokens(token, body.data);
        }
        // The API rejected the refresh token: the session is over
        if (response.status === 401 || response.status === 400) {
            return {...token, error: REFRESH_TOKEN_ERROR};
        }
        // Server error: keep the session and try again on the next request
        return token;
    } catch {
        // API unreachable (restart, network): keep the session and try again on the next request
        return token;
    }
};

export const jwt = async ({ token, user }: { token: JWT; user?: User }): Promise<JWT> => {
    // Just signed in: keep the tokens from the login response
    if (user) {
        return withTokens(token, user.data);
    }
    // Still valid
    if (Date.now() / 1000 < (token.accessTokenExpires ?? 0) - REFRESH_MARGIN_SECONDS) {
        return token;
    }
    // A failed refresh is final: the user has to sign in again
    if (token.error === REFRESH_TOKEN_ERROR) {
        return token;
    }
    return refreshAccessToken(token);
};

export const session = async ({ session, token }: { session: Session; token: JWT }): Promise<Session> => {
    session.user = decodeClaims(token.token) as User;
    session.token = token.token;
    session.accessTokenExpires = token.accessTokenExpires;
    session.error = token.error;
    return session;
};

/**
 * The browser's address as this server received it: the last X-Forwarded-For entry
 * (added by Next.js or the reverse proxy in front of it), else X-Real-IP.
 */
const clientIp = (headers?: Record<string, any>): string | undefined => {
    const header = (name: string): string | undefined => {
        const value = headers?.[name];
        return Array.isArray(value) ? value[value.length - 1] : value;
    };
    const forwarded = header("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean);
    return forwarded?.[forwarded.length - 1] || header("x-real-ip") || undefined;
};

export const authOption: NextAuthOptions = ({
    secret: process.env.NEXTAUTH_SECRET,
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                user_id: {},
                password: {},
            },
            async authorize(credentials, req) {
                if (!credentials || !credentials.user_id || !credentials.password) {
                    throw new Error("User ID and Password are required.");
                }

                const authRequest: AuthRequest = {
                    user_id: credentials?.user_id,
                    password: credentials?.password
                }

                const response = await authService.login(authRequest, clientIp(req?.headers)).catch((err) => err);

                if (response?.status === 200) {
                    return response.data;  // Return the user data if login is successful
                }
                throw new Error(response?.message || "Invalid username or password");
            }
        })
    ],
    session: {
        strategy: "jwt",
        // Signed out after 2 hours without activity. While active, the access token is
        // refreshed in the jwt callback, up to the refresh token's lifetime (7 days).
        maxAge: (2 * 60 - 2) * 60,
    },
    callbacks:{
        jwt,
        session
    },
    pages: {
        signIn: '/login'
    }
})

declare module "next-auth" {
    /**
     * Returned by `useSession`, `getSession` and received as
     * a prop on the `SessionProvider` React Context
     */
    interface Session {
        accessTokenExpires?: number;
        token?: string;
        /** "RefreshTokenError" when the session can no longer be refreshed */
        error?: string;
        user?: User;
    }

    interface User {
        status: {
            code: number;
            message: string;
        };
        data: {
            access_token: string;
            refresh_token: string;
            token_type: string;
            expires_in: number;
        };
        sub: string;
        scope: string;
    }
}

declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
    interface JWT {
        accessTokenExpires?: number;
        refreshToken?: string;
        token?: string;
        error?: string;
        exp?: number;
        iat?: number;
        jti?: string;
    }
}

export default NextAuth(authOption);
