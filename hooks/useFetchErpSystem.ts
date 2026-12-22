import {useQuery} from "@tanstack/react-query";
import erpSystemService from "@/services/erp-system.service";
import {ERPSystemParams} from "@/types/erp-system";

const useFetchErpSystem = (params:ERPSystemParams) => {
    const {data,  isLoading, isError} = useQuery({
        queryKey: ["erp-system", params],
        queryFn: async () => erpSystemService.getERPSystem(params),
        retry: 1,
        retryOnMount: false, // Don't retry when the component mounts
    });

    return {
        isLoading,
        isError,
        data: data?.erp_systems ?? [],
        pagination: data?.pagination,
    }
}

export default useFetchErpSystem;
