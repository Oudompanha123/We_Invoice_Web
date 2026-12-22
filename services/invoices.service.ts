import {http} from "@/utils/http";
import {InvoiceParams, InvoiceResponses} from "@/types/invoices";
import {API_ENDPOINTS} from "@/utils/endpoints";
import {generateRequestId} from "@/utils/request-id-generator";

const getInvoices = async (params: InvoiceParams): Promise<InvoiceResponses> => {
    const { data } = await http.get(API_ENDPOINTS.INVOICE.GET_ALL.url,{
        params: params,
        headers: {
            'X-Api-Id': API_ENDPOINTS.INVOICE.GET_ALL.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.INVOICE.GET_ALL.id),
        }
    });
    return data.data;
};

export const invoicesService = {
    getInvoices,
}

export default invoicesService;
