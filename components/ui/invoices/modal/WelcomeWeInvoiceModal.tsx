import React from "react";
import Image from "next/image";
import {useTranslations} from "next-intl";

const WelcomeWeInvoiceModal = () => {
    const t = useTranslations("Invoice");
    return (
        <div className="modal fade" id="WelcomeWeInvoiceModalId">
            <div className="modal-dialog modal-dialog-centered wl-width-320">
                <div className="modal-content wl-modal-content d-flex flex-column">
                    <div className="wl-modal-icon mt-3">
                        <Image
                            alt="Default Dialog Icon"
                            aria-hidden="true"
                            width="48"
                            height="48"
                            className="wl-modal-icon-img"
                            src="/public/assets/common/page/wl-invoice-pc.svg"
                        />
                    </div>
                    <div className="wl-modal-header p-3">
                        <span className="wl-title-md text-center">{t("welcome_to_we_invoice")}</span>
                    </div>
                    <div className="wl-modal-body text-center px-3 mb-3">
                        <span className="wl-body-sm">{t("connect_erp_system")}</span>
                    </div>
                    <div className="d-flex justify-content-end align-items-center gap-2 p-3">
                        <button
                            data-bs-toggle="modal"
                            data-bs-target="#SkipAddingErpSystemModalId"
                            type="button"
                            className="wl-btn-primary-text"
                        >
                            {t("skip")}
                        </button>
                        <button
                            data-bs-toggle="modal"
                            data-bs-target="#RegisterERPSystemFormModalId"
                            type="button"
                            className="wl-btn-primary"
                        >
                            {t("register_erp")}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default WelcomeWeInvoiceModal;