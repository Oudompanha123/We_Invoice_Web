"use client"
import invoicesService from "@/services/invoices.service";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {useSessionStorage} from "@/hooks/useSessionStorage";
import dayjs from "dayjs";
import {ProfileData} from "@/types/myprofile";

const useFetchInvoices = (searchParams: URLSearchParams) => {
    const queryClient = useQueryClient();
    const profile = queryClient.getQueryData<ProfileData>(['user']);
    const [storeValue] = useSessionStorage<any>(`dfn-${profile}`, {
        start_date: dayjs().subtract(1, 'M').format('YYYY-MM-DD'),
        end_date: dayjs().format('YYYY-MM-DD')
    });

    console.log("Start Date ", storeValue.start_date)
    console.log("End Date ", storeValue.end_date)

    const start_date = searchParams.get("start_date") ?? storeValue.start_date;
    const end_date = searchParams.get("end_date") ?? storeValue.end_date;
    const page_size = searchParams.get("page_size") ?? 10;
    const page_number = searchParams.get("page_number") ?? 0;
    const erp_system = searchParams.get("erp_system") ?? ""
    const search_value = searchParams.get("search_value") ?? ""
    const sort_columns = searchParams.get("sort_columns") ?? ""

    const reqParams = {
        start_date,
        end_date,
        erp_system,
        page_size: +page_size > 100 ? 100 : +page_size < 10 ? 10 : page_size,
        page_number: +page_number < 1 ? 0 : +page_number,
        search_value,
        sort_columns
    }

    const {data,  isLoading, isError} = useQuery({
        queryKey: ["invoices", reqParams],
        queryFn: async () => invoicesService.getInvoices(reqParams),
        retry: 1,
        retryOnMount: false, // Don't retry when the component mounts
    })

    return {
        isLoading,
        isError,
        data: data?.invoices,
        pagination: data?.pagination,
    }
}

export default useFetchInvoices;
