import createNextIntlPlugin from 'next-intl/plugin';

// Profile pictures come from the API (/api/v1/image/...): allow its host for next/image
const apiUrl = process.env.NEXT_PUBLIC_WE_INVOICE_API_URL;
const imageHosts = [{ protocol: 'http', hostname: 'localhost' }];
if (apiUrl) {
    try {
        const { protocol, hostname } = new URL(apiUrl);
        imageHosts.push({ protocol: protocol.replace(':', ''), hostname });
    } catch {
        // An invalid URL fails elsewhere with a clearer message
    }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [...imageHosts, { protocol: 'https', hostname: 'weloop.vercel.app' }],
    },
    webpack: (config) => {
        // next-intl's plugin uses a dynamic import() that webpack's cache can't
        // trace, which logs harmless "Parsing of ... for build dependencies
        // failed" warnings. Only show infrastructure errors.
        config.infrastructureLogging = {
            ...config.infrastructureLogging,
            level: 'error',
        };
        return config;
    },
    redirects: async () => {
        return [
            {
                source: "/",
                destination: "/invoices",
                permanent: true,
            },
        ];
    },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
