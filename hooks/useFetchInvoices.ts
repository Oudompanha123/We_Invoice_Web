"use client"
import invoicesService from "@/services/invoices.service";
import {keepPreviousData, useQuery, useQueryClient} from "@tanstack/react-query";
import {useSessionStorage} from "@/hooks/useSessionStorage";
import dayjs from "dayjs";
import {ProfileData} from "@/types/myprofile";
import {InvoiceDirection} from "@/types/invoices";

const useFetchInvoices = (searchParams: URLSearchParams) => {
    const queryClient = useQueryClient();
    const profile = queryClient.getQueryData<ProfileData>(['user']);
    const [storeValue] = useSessionStorage<any>(`dfn-${profile}`, {
        start_date: dayjs().subtract(1, 'M').format('YYYY-MM-DD'),
        end_date: dayjs().format('YYYY-MM-DD')
    });

    const start_date = searchParams.get("start_date") ?? storeValue.start_date;
    const end_date = searchParams.get("end_date") ?? storeValue.end_date;
    const page_size = searchParams.get("page_size") ?? 10;
    const page_number = searchParams.get("page_number") ?? 0;
    const erp_system = searchParams.get("erp_system") ?? ""
    const search_value = searchParams.get("search_value") ?? ""
    const sort_columns = searchParams.get("sort_columns") ?? ""
    const direction = (["inbox", "sent"].includes(searchParams.get("direction") ?? "")
        ? searchParams.get("direction") : "all") as InvoiceDirection

    const reqParams = {
        start_date,
        end_date,
        erp_system,
        page_size: +page_size > 100 ? 100 : +page_size < 10 ? 10 : page_size,
        page_number: +page_number < 1 ? 0 : +page_number,
        search_value,
        sort_columns,
        direction,
    }

    const {data,  isLoading, isError, isFetching, isPlaceholderData} = useQuery({
        queryKey: ["invoices", reqParams],
        queryFn: async () => invoicesService.getInvoices(reqParams),
        // Keep the current rows while a new search / filter / page loads, so the list (and the
        // search box being typed in) stays on screen instead of turning into the loading skeleton
        placeholderData: keepPreviousData,
        retry: 1,
        retryOnMount: false, // Don't retry when the component mounts
    })

    return {
        isLoading,
        isError,
        isUpdating: isFetching && isPlaceholderData,
        data: data?.invoices,
        pagination: data?.pagination,
        counts: data?.counts,
    }
}

export default useFetchInvoices;
