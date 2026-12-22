import React from "react";
import Image from "next/image";
import {useTranslations} from "next-intl";

const ErpSystemAddedModal = () => {
    const t = useTranslations("Invoice");

    return (
        <div className="modal fade" id="ErpSystemAddedModalId">
            <div className="modal-dialog modal-dialog-centered wl-width-320">
                <div className="modal-content wl-modal-content d-flex flex-column">
                    <div className="wl-modal-icon mt-3">
                        <Image
                            alt="Default Dialog Icon"
                            aria-hidden="true"
                            width="48"
                            height="48"
                            className="wl-modal-icon-img"
                            src="/public/assets/common/page/wl-invoice-tick.svg"
                        />
                    </div>
                    <div className="wl-modal-header p-3">
                        <span className="wl-title-md text-center">{t("erp_system_add_successfully")}</span>
                    </div>
                    <div className="wl-modal-body px-3 mb-3">
                        <div className="text-center">
                            {t("erp_system_successfully_added")}
                        </div>
                        </div>
                            <div className="d-flex justify-content-end align-items-center gap-2 p-3">
                                <button
                                    data-bs-toggle="modal"
                                    data-bs-target="#RegisterERPSystemFormModalId"
                                    type="button"
                                    className="wl-btn-primary-text"
                                >
                                    {t("add_another_erp")}
                                </button>
                                <a href="./[invoices]-default-with-banner.html">
                                    <button type="button" className="wl-btn-primary">
                                        {t("done_for_now")}
                                    </button>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
    )
}
export default ErpSystemAddedModal;