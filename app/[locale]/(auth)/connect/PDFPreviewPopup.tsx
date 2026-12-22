// Import styles

import { Spinner } from "react-bootstrap";

const PDFPreviewPopup = ({ pdfUrl, isOpen, onClose, isLoading }: any) => {

    if (!isOpen) return null;

    return (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content" style={{ border: 'none', borderRadius: '0' }}>
                    <div className="modal-header">
                        <h5 className="modal-title">PDF Preview</h5>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={onClose}
                            aria-label="Close"
                        ></button>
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