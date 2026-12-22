// "use client"
// import React, {useState} from "react";
// import {useMutation, useQueryClient} from "@tanstack/react-query";
// import RegisterERPSystemFormModal, {
//     CreateERPSystemRequest
// } from "@/components/ui/settings/erp-integration/modal/RegisterERPSystemFormModal";
// import {ERPSystemRequest} from "@/types/erp-system";
// import erpSystemService from "@/services/erp-system.service";
// import toast from "react-hot-toast";
// import {useErpSystemStore} from "@/lib/store/store";
//
// const RegisterERPSystem = () => {
//
//     const queryClient = useQueryClient();
//     const erpSystemStore = useErpSystemStore();
//
//     // ✅ Handle Mutation
//     const mutation = useMutation({
//         mutationFn: (data: ERPSystemRequest) => {
//             if (erpSystemStore.updateData) {
//                 return erpSystemService.updateErpSystem(erpSystemStore.updateData.id, data);
//             }
//             return erpSystemService.createErpSystem(data);
//         },
//         onMutate: () => {
//             toast.loading("Processing...");
//         },
//         onSuccess: () => {
//             toast.dismiss();
//             toast.success(erpSystemStore.updateData ? "ERP System Updated!" : "ERP System Created!");
//             erpSystemStore.setOpen(false);  // Close modal on success
//             queryClient.invalidateQueries({ queryKey: ["erp-system"] }).then(r => r);  // ✅ Refetch ERP data
//         },
//         onError: (error) => {
//             toast.dismiss();
//             toast.error("Error: " + error.message);
//         },
//     });
//
//     const onSubmit = (data: CreateERPSystemRequest) => {
//         const reqBody: ERPSystemRequest = {
//             sys_name: data?.systemName!,
//             company_name: data?.companyName!,
//             vat_tin: data?.vatTin!,
//             api_key: data?.apiKey!
//         };
//
//         mutation.mutate(reqBody);
//     };
//
//     return(
//         <>
//             {
//                 erpSystemStore.open && <RegisterERPSystemFormModal
//                     // isSuccess={mutation.isSuccess}
//                     // open={erpSystemStore.open}
//                     onSubmit={onSubmit}
//                 />
//             }
//         </>
//     )
// }
// export default RegisterERPSystem;