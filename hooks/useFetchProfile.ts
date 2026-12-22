import {useQuery} from "@tanstack/react-query";
import profileService from "@/services/profile.service";

const useFetchProfile = ()=>{
    const {data,  isLoading, isError} = useQuery({
        queryKey: ["user"],
        queryFn: async () => profileService.getProfile(),
    })
    return {
        data: data,
        isLoading,
        isError,
    }
}
export default useFetchProfile;
