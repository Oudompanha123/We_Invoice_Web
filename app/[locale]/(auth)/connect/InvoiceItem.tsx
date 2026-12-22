import { useState } from "react"
import { Spinner } from "react-bootstrap"
import PDFPreviewPopup from "@/components/shared/PDFPreviewPopup";
import { clientFetch } from "./clientApi";

const InvoiceItem = ({ invoice }: any) => {
    const [loading, setLoading] = useState<boolean>(false);
    const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
    const [pdfUrl, setPdfUrl] = useState<string>("");

    const handleViewInvoice = (invoiceId: string) => {
        try {
            setLoading(true);
            clientFetch(`/documents/download/${encodeURIComponent(invoiceId)}`, {
                method: 'GET',
                headers: {
                    'X-Member-Id': sessionStorage.getItem("memberId") || ""
                }
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to download PDF');
                }
                return response.blob();
            })
            .then(blob => {
                const url = window.URL.createObjectURL(blob);
                setPdfUrl(url);
                setIsPopupOpen(true);
            })
            .catch(error => {
                console.error('Download error:', error);
                alert('Failed to download PDF');
            }).finally(() => {
                setLoading(false);
            });
        } catch (error) {
            console.error('Error parsing data:', error);
            alert('Error accessing PDF');
            setLoading(false);
        }
    }

    return (
        <>
            <tr>
                <td>{invoice.documentNumber}</td>
                <td>{invoice.documentId}</td>
                <td>{invoice.documentDate}</td>
                <td>{invoice.amount}</td>
                <td>
                    <button onClick={() => handleViewInvoice(invoice.documentId)} className="btn btn-primary">
                        {
                            loading ? <Spinner animation="border" variant="light" /> : "View"
                        }
                    </button>
                </td>
            </tr>
            <PDFPreviewPopup
                pdfUrl={pdfUrl}
                isOpen={isPopupOpen}
                onClose={() => setIsPopupOpen(false)}
                isLoading={loading}
            />
        </>
    );
}

export default InvoiceItem
