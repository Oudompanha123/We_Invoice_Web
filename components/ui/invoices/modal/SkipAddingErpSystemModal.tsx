import React from "react";
import {useTranslations} from "next-intl";

const SkipAddingErpSystemModal = () => {
    const t = useTranslations("Invoice");
    return (
        <div className="modal fade" id="SkipAddingErpSystemModalId">
            <div className="modal-dialog modal-dialog-centered wl-width-320">
                <div className="modal-content wl-modal-content d-flex flex-column">
                    <div className="wl-modal-header p-3">
                        <span className="wl-title-md">{t("skip_adding_an_erp_system_for_now")}</span>
                    </div>
                    <div className="wl-modal-body px-3 mb-3">
                        {t("you_can_always_do_it_later_in_setting")}
                        <span className="d-inline">
                          <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="currentColor"
                          >
                            <path
                                d="M8.66433 13.1839L7.76944 12.299L10.8767 9.19176H3.07129V7.89915H10.8767L7.76944 4.79688L8.66433 3.90696L13.3028 8.54545L8.66433 13.1839Z"
                            />
                          </svg>
                        </span>
                        {t("integration")}
                    </div>
                    <div className="d-flex justify-content-end align-items-center gap-2 p-3">
                        <button
                            data-bs-toggle="modal"
                            data-bs-target="#RegisterERPSystemFormModalId"
                            type="button"
                            className="wl-btn-primary-text"
                        >
                            {t("no_i_want_to_set_up")}
                        </button>
                        <a href="./[invoices]-default-with-banner.html">
                            <button type="button" className="wl-btn-primary">{t("yes_skip")}</button>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default SkipAddingErpSystemModal;