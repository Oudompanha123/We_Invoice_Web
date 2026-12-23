import {http} from "@/utils/http";
import {
    ERPAPIKeyResponse,
    ERPSystemParams,
    ERPSystemRequest,
    ERPSystemResponses,
    ERPSystems,
    SystemNameRes,
    WebhookDelivery,
    WebhookTestResult
} from "@/types/erp-system";
import {API_ENDPOINTS} from "@/utils/endpoints";
import {MessageFormatter} from "@internationalized/message";
import {formatString} from "typescript-string-operations";
import {generateRequestId} from "@/utils/request-id-generator";

const getERPSystem = async (params?:ERPSystemParams): Promise<ERPSystemResponses> => {
    const {data} = await http.get(API_ENDPOINTS.ERP_INTEGRATION.GET_ALL.url, {
        params: {
            erp_system: params?.erp_system,
            search_value: params?.search_value,
            page_number: params?.page_number,
            page_size: params?.page_size,
            sort_columns: params?.sort_columns,
        },
        headers: {
            'X-Api-Id': API_ENDPOINTS.ERP_INTEGRATION.GET_ALL.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.ERP_INTEGRATION.GET_ALL.id),
        }
    });
    return data.data;
}

const createErpSystem = async (payload: ERPSystemRequest) => {
    return await http.post(API_ENDPOINTS.ERP_INTEGRATION.CREATE.url, payload, {
        headers: {
            'X-Api-Id': API_ENDPOINTS.ERP_INTEGRATION.CREATE.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.ERP_INTEGRATION.CREATE.id),
        }
    });
}

const updateErpSystem = async (id: number, data: Partial<ERPSystemRequest>)=> {
    return await http.patch(formatString(API_ENDPOINTS.ERP_INTEGRATION.UPDATE.url, id),data, {
        headers: {
            'X-Api-Id': API_ENDPOINTS.ERP_INTEGRATION.UPDATE.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.ERP_INTEGRATION.UPDATE.id),
        }
    });
}

const deleteErpSystem = async (id: number | string)=> {
    return await http.delete(formatString(API_ENDPOINTS.ERP_INTEGRATION.DELETE.url, id), {
        headers: {
            'X-Api-Id': API_ENDPOINTS.ERP_INTEGRATION.DELETE.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.ERP_INTEGRATION.DELETE.id),
        }
    });
}

async function generateApiKey(id: number): Promise<ERPAPIKeyResponse> {
    const response = await http.get(API_ENDPOINTS.ERP_INTEGRATION.GENERATE_API_KEY.url, {
        params: {erp_sys_id: id},
        headers: {
            'X-Api-Id': API_ENDPOINTS.ERP_INTEGRATION.GENERATE_API_KEY.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.ERP_INTEGRATION.GENERATE_API_KEY.id),
        }
    })
    return response?.data?.data
}

const getErpSystemName = async () : Promise<SystemNameRes[]> => {
    const {data} = await http.get(API_ENDPOINTS.ERP_INTEGRATION.GET_ERP_SYSTEM_NAME.url, {
        headers: {
            'X-Api-Id': API_ENDPOINTS.ERP_INTEGRATION.GET_ERP_SYSTEM_NAME.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.ERP_INTEGRATION.GET_ERP_SYSTEM_NAME.id),
        }
    });
    return data?.data;
}

const headersFor = (id: string) => ({
    'X-Api-Id': id,
    'X-Request-Id': generateRequestId(id),
});

/** New API key, which also signs the webhooks: the ERP has to be given the new key */
const regenerateApiKey = async (id: number): Promise<ERPSystems> => {
    const e = API_ENDPOINTS.ERP_INTEGRATION.REGENERATE_API_KEY;
    const {data} = await http.post(formatString(e.url, id), null, {headers: headersFor(e.id)});
    return data?.data;
};

const sendWebhookTest = async (id: number): Promise<WebhookTestResult> => {
    const e = API_ENDPOINTS.ERP_INTEGRATION.WEBHOOK_TEST;
    const {data} = await http.post(formatString(e.url, id), null, {headers: headersFor(e.id)});
    return data?.data;
};

const getWebhookDeliveries = async (id: number): Promise<WebhookDelivery[]> => {
    const e = API_ENDPOINTS.ERP_INTEGRATION.WEBHOOK_DELIVERIES;
    const {data} = await http.get(formatString(e.url, id), {headers: headersFor(e.id)});
    return data?.data ?? [];
};

const retryWebhookDelivery = async (id: number, deliveryId: number): Promise<WebhookDelivery> => {
    const e = API_ENDPOINTS.ERP_INTEGRATION.WEBHOOK_RETRY;
    const {data} = await http.post(formatString(e.url, id, deliveryId), null, {headers: headersFor(e.id)});
    return data?.data;
};

export const erpSystemService = {
    getERPSystem,
    createErpSystem,
    updateErpSystem,
    deleteErpSystem,
    generateApiKey,
    getErpSystemName,
    regenerateApiKey,
    sendWebhookTest,
    getWebhookDeliveries,
    retryWebhookDelivery,
}

export default erpSystemService;
