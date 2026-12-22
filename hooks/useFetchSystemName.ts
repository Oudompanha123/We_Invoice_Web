"use client"
import {useQuery} from "@tanstack/react-query";
import erpSystemService from "@/services/erp-system.service";

const useFetchSystemName = () => {
    const {data,  isLoading, isError} = useQuery({
        queryKey: ["system-name"],
        queryFn: async () => erpSystemService.getErpSystemName(),
        retry: 1,
        retryOnMount: false, // Don't retry when component mounts
    });

    return {
        isLoading,
        isError,
        systemNameData: data || [],
    }
}

export default useFetchSystemName;
