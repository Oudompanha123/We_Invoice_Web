import createNextIntlPlugin from 'next-intl/plugin';

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['localhost'],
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
