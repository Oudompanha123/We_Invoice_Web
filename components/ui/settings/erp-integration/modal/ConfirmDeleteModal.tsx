import React from "react";
import {Modal} from "react-bootstrap";
import {useTranslations} from "next-intl";

type Props = {
    isOpen?: boolean
    setIsOpen: (isOpen: boolean) => void
    handleClickDelete: () => void
}

const ConfirmDeleteModal: React.FC<Props> = ({isOpen = false, setIsOpen, handleClickDelete}) => {
    const t = useTranslations("Settings");
    return (
        <>
            {
                isOpen && (
                    <>
                        <div className="modal d-block" tabIndex={-1} role="dialog">
                            <Modal show={isOpen} dialogClassName="modal-dialog modal-dialog-centered wl-width-320" onHide={() => setIsOpen(false)}>
                                <div className=" wl-modal-content d-flex flex-column ">
                                    <div className="wl-modal-header p-3">
                                        <span className="wl-title-md">{t("confirm_delete")}</span>
                                    </div>
                                    <div className="wl-modal-body px-3 mb-3">
                            <span className="wl-body-sm">
                                Are you sure you want to delete this ERP? <br/> Data will not be saved.
                            </span>
                                    </div>
                                    <div className="d-flex justify-content-end align-items-center gap-2 p-3">
                                        <button
                                            type="button"
                                            className="wl-btn-primary-text"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {t("don't_delete")}
                                        </button>
                                        <button
                                            type="button"
                                            className="wl-btn-primary"
                                            onClick={handleClickDelete}
                                            data-bs-dismiss="modal"
                                        >
                                            {t("yes_delete")}
                                        </button>
                                    </div>
                                </div>
                            </Modal>
                        </div>
                        <div className="modal-backdrop show"></div>
                    </>
                )
            }
        </>
    )
}
export default ConfirmDeleteModal;
