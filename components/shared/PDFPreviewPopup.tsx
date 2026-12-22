import { Spinner } from "react-bootstrap";

type Props = {
    pdfUrl?: string | null;
    isOpen: boolean;
    onClose: () => void;
    isLoading?: boolean;
    title?: string;
    /** When set, a Download button saves the PDF under this name. */
    fileName?: string;
    error?: string | null;
};

const PDFPreviewPopup = ({ pdfUrl, isOpen, onClose, isLoading, title, fileName, error }: Props) => {

    if (!isOpen) return null;

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }} onClick={onClose}>
            <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
                <div className="modal-content" style={{ border: 'none', borderRadius: '0' }}>
                    <div className="modal-header">
                        <h5 className="modal-title">{title ?? "PDF Preview"}</h5>
                        <div className="d-flex align-items-center gap-2 ms-auto">
                            {fileName && pdfUrl && !isLoading && !error && (
                                <a className="btn btn-sm btn-outline-primary" href={pdfUrl} download={fileName}>
                                    Download
                                </a>
                            )}
                            <button
                                type="button"
                                className="btn-close ms-2"
                                onClick={onClose}
                                aria-label="Close"
                            ></button>
                        </div>
                    </div>
                    <div className="modal-body ">
                        <div className="pdf-container" style={{ height: '70vh', width: "100%"}}>
                            {
                                isLoading ?
                                <div className="d-flex justify-content-center align-items-center h-100">
                                    <Spinner animation="border" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </Spinner>
                                </div>
                                : error ?
                                <div className="d-flex justify-content-center align-items-center h-100 text-danger">
                                    {error}
                                </div>
                                :
                                    <object
                                        data={pdfUrl + "#toolbar=0"}
                                        type="application/pdf"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 'none', overflow: 'hidden', }}
                                    >
                                    </object>

                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PDFPreviewPopup;
