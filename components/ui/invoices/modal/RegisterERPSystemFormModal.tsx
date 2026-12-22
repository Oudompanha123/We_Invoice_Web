import React from "react";
import {useTranslations} from "next-intl";

const RegisterERPSystemFormModal = () => {
    const t = useTranslations("Invoice");

    return (
        <div className="modal fade" id="RegisterERPSystemFormModalId">
            <div className="modal-dialog modal-dialog-centered wl-width-480">
                <div className="modal-content wl-modal-content d-flex flex-column">
                    <div className="wl-modal-header p-3 mt-2">
                        <span className="wl-title-md">{t("register_erp_system")}</span>
                    </div>
                    <div className="wl-modal-body d-flex flex-column px-3">
                        <span className="wl-body-sm">{t("to_register_an_erp_system")}</span>
                    </div>
                    <div className="d-flex flex-column gap-4 p-3">
                        <div className="d-flex flex-column gap-3">
                            <span className="wl-title-sm wl-text-primary">{t("company_info")}</span>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">{t("company_name")}</span>
                                <input placeholder="Krong Kampuchea Co., Ltd." type="text"/>
                            </div>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">{t("tax_id_vattin")}<span className="wl-input-required">*</span></span>
                                <input placeholder={t("enter_tax_id")} type="text"/>
                            </div>
                        </div>
                        <div className="d-flex flex-column gap-3">
                            <span className="wl-title-sm wl-text-primary">{t("erp_system_details")}</span>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">{t("erp_system_name")}<span className="wl-input-required">*</span></span>
                                <input placeholder="WABOOKS or WeBill365" type="text"/>
                            </div>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">{t("api_endpoint")}<span className="wl-input-required">*</span></span>
                                <input placeholder="http://api.example.com" type="text"/>
                            </div>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">Database Type <span className="wl-input-required">*</span></span>
                                <div className="dropdown w-100">
                                    <div
                                        data-bs-toggle="dropdown"
                                        className="wl-dropdown-toggle wl-toggle-outline w-100"
                                    >
                                        Select Database
                                    </div>
                                    <div className="dropdown-menu wl-dropdown-menu">
                                        <div className="wl-dropdown-item wl-active">
                                            <div className="d-flex align-items-center gap-2">
                                                Postgres SQL
                                            </div>
                                        </div>
                                        <div className="wl-dropdown-item">
                                            <div className="d-flex align-items-center gap-2">MySQL</div>
                                        </div>
                                        <div className="wl-dropdown-item">
                                            <div className="d-flex align-items-center gap-2">Oracle</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="d-flex flex-column gap-3">
                            <span className="wl-title-sm wl-text-primary">{t("authentication")}</span>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">{t("api_key")}<span className="wl-input-required">*</span></span>
                                <input placeholder={t("enter_api_key")} type="text"/>
                            </div>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">{t("client_id")}<span className="wl-input-required">*</span></span>
                                <input placeholder={t("enter_client_id")} type="text"/>
                            </div>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">{t("client_secret")} <span className="wl-input-required">*</span></span>
                                <input placeholder={t("enter_client_secret")} type="text"/>
                            </div>
                        </div>
                    </div>
                    <div className="d-flex justify-content-end align-items-center gap-2 p-3">
                        <button
                            data-bs-dismiss="modal"
                            type="button"
                            className="wl-btn-primary-text"
                        >
                            {t("cancel")}
                        </button>
                        <button
                            data-bs-toggle="modal"
                            data-bs-target="#ErpSystemAddedModalId"
                            type="button"
                            className="wl-btn-primary"
                        >
                            {t("register")}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default RegisterERPSystemFormModal;
