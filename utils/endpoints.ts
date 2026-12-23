export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: {
            url: '/api/bo/v1/auth/login',
            id: 'AUTH-0100'
        },
        REFRESH: {
            url: '/api/bo/v1/auth/refresh',
            id: 'AUTH-0200'
        }
    },

    INVOICE: {
        GET_ALL: {
            url: '/api/bo/v1/invoices',
            id: 'WINV-0100'
        },
        PDF: {
            url: '/api/bo/v1/invoices/{0}/pdf',
            id: 'WINV-0200'
        }
    },

    PROFILE: {
        GET: {
            url: '/api/bo/v1/profile',
            id: 'PROF-0100'
        },
        UPDATE: {
            url: '/api/bo/v1/profile/update',
            id: 'PROF-0200'
        },
        CHANGE_PASSWORD: {
            url: '/api/bo/v1/profile/update-password',
            id: 'PROF-0300'
        }
    },

    ERP_INTEGRATION: {
        CREATE: {
            url: '/api/bo/v1/erp-system',
            id: 'ERPS-0100'
        },
        GENERATE_API_KEY: {
            url: '/api/bo/v1/erp-system/api-key/generate',
            id: 'ERPS-0200'
        },
        UPDATE: {
            url: '/api/bo/v1/erp-system/{0}',
            id: 'ERPS-0300'
        },
        DELETE:{
            url: '/api/bo/v1/erp-system/{0}',
            id: 'ERPS-0500'
        },
        GET_ALL: {
            url: '/api/bo/v1/erp-system',
            id: 'ERPS-0400'
        },
        GET_ERP_SYSTEM_NAME: {
            url: '/api/bo/v1/erp-system/erp-system-names',
            id: 'ERPS-0600'
        },
        REGENERATE_API_KEY: {
            url: '/api/bo/v1/erp-system/{0}/api-key/regenerate',
            id: 'ERPS-0700'
        },
        WEBHOOK_TEST: {
            url: '/api/bo/v1/erp-system/{0}/webhook/test',
            id: 'ERPS-0800'
        },
        WEBHOOK_DELIVERIES: {
            url: '/api/bo/v1/erp-system/{0}/webhook/deliveries',
            id: 'ERPS-0900'
        },
        WEBHOOK_RETRY: {
            url: '/api/bo/v1/erp-system/{0}/webhook/deliveries/{1}/retry',
            id: 'ERPS-1000'
        }
    }


};

// Helper functions to easily access URLs and IDs
export const getApiId = (url: string) => {
    const endpoint = Object.values(API_ENDPOINTS).flatMap((group) =>
        Object.values(group).find((endpoint) => endpoint.url === url)
    )[0];

    return endpoint ? endpoint.id : null;
}
