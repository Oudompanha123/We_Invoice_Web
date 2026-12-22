import CredentialsProvider from "next-auth/providers/credentials"
import NextAuth, {NextAuthOptions, Session, User} from "next-auth";
import {JWT} from "next-auth/jwt";
import authService from "@/services/auth.service";
import {AuthRequest} from "@/types/auth";

export const jwt = async ({ token, user }: { token: JWT; user?: User }) => {

    if(user){
        token.token = user.data.access_token
    }
    return { ...token, ...user };
};

export const session = ({ session, token }: { session: Session; token: JWT }): Promise<Session> => {

    if (Date.now() / 1000 > token?.accessTokenExpires) {
        return Promise.reject({
            error: new Error("Refresh token has expired. Please log in again to get a new refresh token."),
        });
    }
    const accessTokenData = JSON.parse(atob(token.token?.split(".")?.at(1) || "{}"));

    session.user = accessTokenData;
    token.accessTokenExpires = accessTokenData.exp;
    // session.refreshToken = token?.refreshToken;
    session.token = token?.token;

    return Promise.resolve(session);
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
            async authorize(credentials) {
                console.log("Credentials received:", credentials); // Log the credentials object
                // Check if credentials is null or undefined
                if (!credentials || !credentials.user_id || !credentials.password) {
                    throw new Error("User ID and Password are required.");
                }

                const authRequest: AuthRequest = {
                    user_id: credentials?.user_id,
                    password: credentials?.password
                }

                const response = await authService.login(authRequest).catch((err) => err);

                if (response.status === 200) {
                    return response.data;  // Return the user data if login is successful
                }
                throw new Error(response?.message || "Invalid username or password");
            }
        })
    ],
    session: {
        strategy: "jwt",
        maxAge: (2 * 60 - 2) * 60, // 2 hours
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
        refreshTokenExpires?: number;
        accessTokenExpires?: string;
        refreshToken?: string;
        token?: string;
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
        refreshTokenExpires?: number;
        accessTokenExpires: number;
        refreshToken?: string;
        token: string;
        exp?: number;
        iat?: number;
        jti?: string;
    }
}

export default NextAuth(authOption);
