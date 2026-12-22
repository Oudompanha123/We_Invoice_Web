import React from "react";
import {Modal} from "react-bootstrap";
import {z} from "zod";
import {createErpSystemSchema} from "@/validators/erp-system.schema";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useErpSystemStore} from "@/lib/store/store";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {ERPSystemRequest} from "@/types/erp-system";
import erpSystemService from "@/services/erp-system.service";
import toast from "react-hot-toast";
import {useTranslations} from "next-intl";

type CreateERPSystemRequest = z.infer<typeof createErpSystemSchema>;

const RegisterERPSystemFormModal = () => {
    const queryClient = useQueryClient();
    const erpSystemStore = useErpSystemStore();
    const t = useTranslations("Settings");

    const mutation = useMutation({
        mutationFn: async (data: ERPSystemRequest) => {
            if (erpSystemStore.isUpdate && erpSystemStore.updateData?.id) {
                return await erpSystemService.updateErpSystem(erpSystemStore.updateData.id, data);
            }
            return await erpSystemService.createErpSystem(data);
        },
        onMutate: () => {
            toast.loading("Loading...");
        }
    });

    const onSubmit = (data: CreateERPSystemRequest) => {
        const reqBody: ERPSystemRequest = {
            company_name: data?.companyName!,
            vat_tin: data?.vatTin!,
            system_name: data?.systemName!,
            api_endpoint: data?.apiEndpoint!,
            user_id: data.userId,
            password: data.password
        };

        mutation.mutate(reqBody,{
            onSuccess: () => {
                toast.dismiss();
                toast.success(erpSystemStore.isUpdate ? "ERP System Updated!" : "ERP System Registered!");
                erpSystemStore.setOpen(false);
                queryClient.invalidateQueries({ queryKey: ["erp-system"] }).then(r => r);
            },
            onError: (error) => {
                toast.dismiss();
                toast.error("Error: " + error.message);
            },
        });
    };

    const methods = useForm<CreateERPSystemRequest>({
        resolver: zodResolver(createErpSystemSchema),
        // values: {
        //     companyName: erpSystemStore.isUpdate ? erpSystemStore.updateData?.company_name : "",
        //     vatTin: erpSystemStore.isUpdate ? erpSystemStore.updateData?.vat_tin : "",
        //     systemName: erpSystemStore.isUpdate ? erpSystemStore.updateData?.system_name : "",
        //     apiEndpoint: erpSystemStore.isUpdate ? erpSystemStore.updateData?.api_endpoint : "",
        //     apiKey: erpSystemStore.isUpdate ? erpSystemStore.updateData?.api_key : "",
        // }
    });

    const {
        handleSubmit,
        register,
        formState: {errors,isSubmitting, isValid}
    } = methods;

    const onCancel = () => {
        erpSystemStore.setOpen(false);
    };

    const checkKeyDown = (e: any) => {
        if (e.key === 'Enter') e.preventDefault();
    };
    return (
        <>
            <div className="modal d-block" tabIndex={-1} role="dialog">
                <Modal show={erpSystemStore.open} dialogClassName="modal-dialog modal-dialog-centered wl-width-480 modal-dialog-scrollable" onHide={onCancel}>
                    <form onKeyDown={checkKeyDown} onSubmit={handleSubmit(onSubmit)}>
                        <div className=" wl-modal-content d-flex flex-column ">
                            <div className="wl-modal-header p-3 mt-2">
                                <span className="wl-title-md">{erpSystemStore.isUpdate ? t("update_erp") : t("create_erp")}</span>
                            </div>
                            <div className="wl-modal-body d-flex flex-column px-3">
                            <span className="wl-body-sm">
                                {erpSystemStore.isUpdate ?
                                    t("to_update_an_erp")
                                    :
                                    t("to_register_an_erp")
                                }
                            </span>
                            </div>

                            <div
                                style={{overflow: "auto", maxHeight: "57vh"}}
                                className="d-flex flex-column gap-4 p-3"
                            >
                                {/* Company Info */}
                                <div className="d-flex flex-column gap-3">
                                    <span className="wl-title-sm wl-text-primary">{t("company_info")}</span>
                                    <div className="wl-input-container">
                                        <span className="wl-input-title wl-text-primary">
                                            {t("company_name")} <span className="wl-input-required">*</span>
                                        </span>
                                        <input
                                            {...register("companyName")}
                                            placeholder="Krong Kampuchea Co., Ltd."
                                            type="text"
                                        />
                                        {errors.companyName && (<span style={{ color: "red" }}>{t(`${errors.companyName.message || ""}`)}</span>)}
                                    </div>
                                    <div className="wl-input-container">
                                        <span className="wl-input-title wl-text-primary">
                                            {t("tax_id_vattin")} <span className="wl-input-required">*</span>
                                        </span>
                                        <input
                                            {...register("vatTin")}
                                            placeholder={t("enter_tax_id")}
                                            type="text"
                                        />
                                        {errors.vatTin && <span style={{color: 'red'}}>{t(`${errors.vatTin.message || ""}`)}</span>}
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
                                            />
                                            {errors.systemName && <span style={{color: 'red'}}>{t(`${errors.systemName.message}`)}</span>}
                                    </div>
                                    <div className="wl-input-container">
                                        <span className="wl-input-title wl-text-primary">
                                            User ID <span className="wl-input-required">*</span>
                                        </span>
                                        <input
                                            {...register("userId")}
                                            placeholder="username"
                                            type="text"
                                        />
                                        {errors.userId && <span style={{color: 'red'}}>{t(`${errors.userId.message}`)}</span>}
                                    </div>
                                    <div className="wl-input-container">
                                        <span className="wl-input-title wl-text-primary">
                                            Password <span className="wl-input-required">*</span>
                                        </span>
                                        <input
                                            {...register("password")}
                                            placeholder="password"
                                            type="password"
                                        />
                                        {errors.password && <span style={{color: 'red'}}>{t(`${errors.password.message}`)}</span>}
                                    </div>
                                    <div className="wl-input-container">
                                        <span className="wl-input-title wl-text-primary">
                                            {t("api_endpoint")}
                                        </span>
                                        <input
                                            {...register("apiEndpoint")}
                                            placeholder="https://api.example.com"
                                            type="text"
                                        />
                                        {errors.apiEndpoint && <span style={{color: 'red'}}>{t(errors.apiEndpoint.message || "")}</span>}
                                    </div>
                                </div>
                            </div>
                            {/* Modal Footer */}
                            <div className="d-flex justify-content-end align-items-center gap-2 p-3">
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
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ?
                                        (erpSystemStore.isUpdate ? t("updating") : t("registering"))
                                        :
                                        (erpSystemStore.isUpdate ? t("update") : t("register"))
                                    }
                                </button>
                            </div>
                        </div>
                    </form>
                </Modal>
            </div>
            <div className="modal-backdrop show"></div>
        </>
    );
};

export default RegisterERPSystemFormModal;
