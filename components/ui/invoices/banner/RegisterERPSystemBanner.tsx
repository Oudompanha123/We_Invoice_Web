import React from "react";
import {useTranslations} from "next-intl";
const RegisterERPSystemBanner = () => {
    const t = useTranslations("Invoice");
    return (
        <div id="mainBanner" className="wl-banner wl-banner-action" aria-hidden="false">
            <div className="wl-banner-info">
                <span className="wl-banner-info-icon"></span>
                <span>{t("register_erp_system_to_we_invoice")}</span>
            </div>
            <div className="d-inline-flex align-items-center gap-2">
                <button
                    data-bs-toggle="modal"
                    data-bs-target="#RegisterERPSystemFormModalId"
                    id="toggleButton"
                    type="button"
                >
                    {t("register_now")}
                </button>
                <div className="wl-banner-close"></div>
            </div>
        </div>
    )
}
export default RegisterERPSystemBanner;