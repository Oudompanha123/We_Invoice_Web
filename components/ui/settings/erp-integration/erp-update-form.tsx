import React, {useState} from 'react';
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {erpSystemSchema} from "@/validators/erp-system.schema";
import {ERPSystemRequest} from "@/types/erp-system";
import toast from "react-hot-toast";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {useTranslations} from "next-intl";
import erpSystemService from "@/services/erp-system.service";
import {z} from "zod";
import {useERPDetails} from "@/lib/store";
import {usePermission} from "@/hooks/use-permission";

type CreateERPSystemRequest = z.infer<typeof erpSystemSchema>;

const ErpUpdateForm = () => {
    const [isEditing, setIsEditing] = useState(false); // State to manage edit mode
    const erpDetailsStore = useERPDetails();
    const erpData = erpDetailsStore.data;

    const {forResource} = usePermission()
    const erpPermission = forResource("ERP_INTEGRATION");

    const queryClient = useQueryClient();
    const t = useTranslations("Settings");

    const mutation = useMutation({
        mutationFn: async (data: Partial<ERPSystemRequest>) => {
            return await erpSystemService.updateErpSystem(+erpData?.id!, data);
        },
        onMutate: () => {
            toast.loading("Loading...");
        }
    });

    const onSubmit = (data: CreateERPSystemRequest) => {
        const reqBody: Partial<ERPSystemRequest> = {
            company_name: data?.companyName!,
            vat_tin: data?.vatTin!,
            system_name: data?.systemName!,
            api_endpoint: data?.apiEndpoint!,
            // "" clears the value
            bakong_account_id: data?.bakongAccountId?.trim() ?? "",
            khqr_merchant_id: data?.khqrMerchantId?.trim() ?? "",
            khqr_acquiring_bank: data?.khqrAcquiringBank?.trim() ?? "",
            khqr_city: data?.khqrCity?.trim() ?? "",
        };

        mutation.mutate(reqBody, {
            onSuccess: (res: any) => {
                toast.dismiss();
                toast.success( "ERP System Updated!");
                // The details (e.g. the Webhook section) show the saved values, such as the normalised URL
                if (res?.data?.data) erpDetailsStore.setData(res.data.data);
                queryClient.invalidateQueries({queryKey: ["erp-system"]}).then(r => r);
                setIsEditing(false); // Disable editing after success
            },
            onError: (error) => {
                toast.dismiss();
                toast.error("Error: " + error.message);
            },
        });
    };

    const {
        handleSubmit,
        register,
        formState: {errors}
    } = useForm<CreateERPSystemRequest>({
        resolver: zodResolver(erpSystemSchema),
        values: {
            companyName: erpData?.company_name!,
            vatTin: erpData?.vat_tin!,
            systemName: erpData?.system_name!,
            apiEndpoint: erpData?.api_endpoint,
            bakongAccountId: erpData?.bakong_account_id ?? "",
            khqrMerchantId: erpData?.khqr_merchant_id ?? "",
            khqrAcquiringBank: erpData?.khqr_acquiring_bank ?? "",
            khqrCity: erpData?.khqr_city ?? "",
        }
    });

    const onCancel = () => {
        // erpDetailsStore.setOpen(false)
        // erpDetailsStore.setData(null)
        setIsEditing(false);
    };

    const checkKeyDown = (e: any) => {
        if (e.key === 'Enter') e.preventDefault();
    };

    return (
        <>
            <form onKeyDown={checkKeyDown} onSubmit={handleSubmit(onSubmit)}>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4 className="mb-0">Update ERP System</h4>
                    <div className="wl-header-actions">
                        {
                            !isEditing ? (
                                <button
                                    type="button"
                                    className="wl-btn-primary-outline wl-btn-action wl-icon-edit"
                                    aria-label="Edit item"
                                    onClick={() => setIsEditing(true)}
                                >
                                    {t("edit")}
                                </button>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        className="wl-btn-primary-text"
                                        onClick={onCancel}
                                    >
                                        {t("cancel")}
                                    </button>
                                    <button
                                        type="submit"
                                        className="wl-btn-primary"
                                        disabled={(mutation.isPending)}
                                    >
                                        {mutation.isPending ?
                                            t("updating")
                                            :
                                            t("update")
                                        }
                                    </button>
                                </>
                            )
                        }
                    </div>
                </div>
                <div className=" wl-modal-content d-flex flex-column ">

                    <div className="wl-modal-body d-flex flex-column">
                            <span className="wl-body-sm">
                              {t("to_update_an_erp")}
                            </span>
                    </div>

                    <div className="d-flex flex-column gap-4">
                        {/* Company Info */}
                        <div className="d-flex flex-column gap-3">
                            <span className="wl-title-sm wl-text-primary">{t("company_info")}</span>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">{t("company_name")}</span>
                                <input
                                    {...register("companyName")}
                                    placeholder="Krong Kampuchea Co., Ltd."
                                    type="text"
                                    disabled={!isEditing || erpPermission.isReadOnly}
                                />
                            </div>
                            <div className="wl-input-container">
                                        <span className="wl-input-title wl-text-primary">
                                            {t("tax_id_vattin")} <span className="wl-input-required">*</span>
                                        </span>
                                <input
                                    {...register("vatTin")}
                                    placeholder={t("enter_tax_id")}
                                    type="text"
                                    disabled={!isEditing || erpPermission.isReadOnly}
                                />
                                {errors.vatTin && <span style={{color: 'red'}}>{errors.vatTin.message}</span>}
                            </div>
                        </div>

                        {/* ERP System Details */}
                        <div className="d-flex flex-column gap-3">
                            <span className="wl-title-sm wl-text-primary">{t("erp_system_details")}</span>
                            <div className="wl-input-container">
                                        <span className="wl-input-title wl-text-primary">
                                            {t("erp_system_name")} <span className="wl-input-required">*</span>
                                        </span>
                                <input
                                    {...register("systemName")}
                                    placeholder="WABOOKS or WeBill365"
                                    type="text"
                                    disabled={!isEditing || erpPermission.isReadOnly}
                                />
                                {errors.systemName && <span style={{color: 'red'}}>{errors.systemName.message}</span>}
                            </div>
                            <div className="wl-input-container">
                                        <span className="wl-input-title wl-text-primary">
                                            {t("api_endpoint")}
                                        </span>
                                <input
                                    {...register("apiEndpoint")}
                                    placeholder="https://api.example.com"
                                    type="text"
                                    disabled={!isEditing}
                                />
                                {errors.apiEndpoint && <span style={{color: 'red'}}>{errors.apiEndpoint.message}</span>}
                            </div>
                        </div>

                        {/* KHQR: generated on the tax invoice when the ERP sends no KHQR code */}
                        <div className="d-flex flex-column gap-3">
                            <span className="wl-title-sm wl-text-primary">KHQR payment</span>
                            <span className="wl-body-sm text-muted">
                                With a Bakong account, invoices without a KHQR code from the ERP get one generated
                                for their grand total (USD or KHR).
                            </span>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">Bakong account ID</span>
                                <input {...register("bakongAccountId")} placeholder="yourname@ppcb" type="text"
                                       disabled={!isEditing}/>
                                {errors.bakongAccountId && <span style={{color: 'red'}}>{errors.bakongAccountId.message}</span>}
                            </div>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">Merchant ID (merchant accounts only)</span>
                                <input {...register("khqrMerchantId")} placeholder="Leave empty for an individual account"
                                       type="text" disabled={!isEditing}/>
                                {errors.khqrMerchantId && <span style={{color: 'red'}}>{errors.khqrMerchantId.message}</span>}
                            </div>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">Acquiring bank</span>
                                <input {...register("khqrAcquiringBank")} placeholder="e.g. PPCBank" type="text"
                                       disabled={!isEditing}/>
                                {errors.khqrAcquiringBank && <span style={{color: 'red'}}>{errors.khqrAcquiringBank.message}</span>}
                            </div>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">City</span>
                                <input {...register("khqrCity")} placeholder="Phnom Penh" type="text"
                                       disabled={!isEditing}/>
                                {errors.khqrCity && <span style={{color: 'red'}}>{errors.khqrCity.message}</span>}
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
};

export default ErpUpdateForm;
