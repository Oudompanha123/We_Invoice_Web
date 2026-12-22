// Demo of a third-party client app calling the We-Invoice open API (/openapi/api/client/v1).
// A real client app would keep client_secret on its own server, never in browser code.

const API = `${process.env.NEXT_PUBLIC_WE_INVOICE_API_URL}/openapi/api/client/v1`;
const TOKEN_KEY = "token";
const EXPIRES_KEY = "tokenExpiresAt";

const fetchToken = async (): Promise<string> => {
    const res = await fetch(`${API}/auth/token`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({client_id: "testclient", client_secret: "testsecret"}),
    });
    if (!res.ok) {
        throw new Error(`Client token request failed (${res.status})`);
    }
    const json = await res.json();
    const token: string = json.data.access_token;
    const expiresIn: number = json.data.expires_in ?? 3600;
    sessionStorage.setItem(TOKEN_KEY, token);
    sessionStorage.setItem(EXPIRES_KEY, String(Date.now() + expiresIn * 1000));
    return token;
};

/** The client token, fetched again when missing or about to expire. */
export const clientToken = async (): Promise<string> => {
    const token = sessionStorage.getItem(TOKEN_KEY);
    const expiresAt = Number(sessionStorage.getItem(EXPIRES_KEY) || 0);
    if (token && expiresAt - Date.now() > 30_000) {
        return token;
    }
    return fetchToken();
};

/** fetch() against the client API with the bearer token; on 401 gets a new token and retries once. */
export const clientFetch = async (path: string, init: RequestInit = {}): Promise<Response> => {
    const send = (token: string) => fetch(`${API}${path}`, {
        ...init,
        headers: {...(init.headers || {}), Authorization: `Bearer ${token}`},
    });
    const res = await send(await clientToken());
    if (res.status === 401) {
        return send(await fetchToken());
    }
    return res;
};

export const AUTHORIZE_URL = (redirectUrl: string) =>
    `${API}/auth/authorize?clientId=testclient&redirectUrl=${encodeURIComponent(redirectUrl)}`;
