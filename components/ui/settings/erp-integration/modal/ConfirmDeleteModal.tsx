import React from "react";
import {Modal} from "react-bootstrap";
import {useTranslations} from "next-intl";

type Props = {
    isOpen?: boolean
    setIsOpen: (isOpen: boolean) => void
    handleClickDelete: () => void
    isDeleting?: boolean
}

/**
 * Rendered by react-bootstrap into document.body (not inside the table cell), centred over the whole
 * screen and stacked above the Settings popup (wl-modal-stacked in globals.css).
 */
const ConfirmDeleteModal: React.FC<Props> = ({isOpen = false, setIsOpen, handleClickDelete, isDeleting = false}) => {
    const t = useTranslations("Settings");
    return (
        <Modal
            show={isOpen}
            onHide={() => !isDeleting && setIsOpen(false)}
            centered
            dialogClassName="wl-width-320"
            className="wl-modal-stacked"
            backdropClassName="wl-modal-stacked-backdrop"
            aria-labelledby="confirm-delete-erp-title"
        >
            <div className="wl-modal-content d-flex flex-column">
                <div className="wl-modal-header p-3">
                    <span className="wl-title-md" id="confirm-delete-erp-title">{t("confirm_delete")}</span>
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
                        disabled={isDeleting}
                    >
                        {t("don't_delete")}
                    </button>
                    <button
                        type="button"
                        className="wl-btn-primary"
                        onClick={handleClickDelete}
                        disabled={isDeleting}
                    >
                        {t("yes_delete")}
                    </button>
                </div>
            </div>
        </Modal>
    )
}
export default ConfirmDeleteModal;
