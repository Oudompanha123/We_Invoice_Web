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

/** The invoice rendered as a TAX INVOICE PDF; undefined when the session ended (the 401 handler signs out). */
const getInvoicePdf = async (id: number | string): Promise<Blob | undefined> => {
    const res = await http.get(API_ENDPOINTS.INVOICE.PDF.url.replace('{0}', encodeURIComponent(String(id))), {
        responseType: 'blob',
        headers: {
            'X-Api-Id': API_ENDPOINTS.INVOICE.PDF.id,
            'X-Request-Id': generateRequestId(API_ENDPOINTS.INVOICE.PDF.id),
        }
    });
    return res?.data;
};

export const invoicesService = {
    getInvoices,
    getInvoicePdf,
}

export default invoicesService;
