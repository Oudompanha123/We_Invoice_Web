"use client";

import React, {useEffect, useState} from "react";
import {createPortal} from "react-dom";
import invoicesService from "@/services/invoices.service";
import PDFPreviewPopup from "@/components/shared/PDFPreviewPopup";

/** The invoice number as a link: opens the TAX INVOICE PDF rendered by the API. */
export default function InvoiceNumberLink({id, invoiceNo}: { id: number | string; invoiceNo: string }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [url, setUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Free the blob once the preview is closed or the row unmounts
    useEffect(() => () => {
        if (url) URL.revokeObjectURL(url);
    }, [url]);

    const openPdf = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setOpen(true);
        setError(null);
        setLoading(true);
        try {
            const pdf = await invoicesService.getInvoicePdf(id);
            if (!pdf) return; // signed out by the 401 handler
            setUrl(URL.createObjectURL(new Blob([pdf], {type: "application/pdf"})));
        } catch (err: any) {
            setError(err?.status === 404 ? "Invoice not found." : "Could not load the invoice PDF.");
        } finally {
            setLoading(false);
        }
    };

    const close = () => {
        setOpen(false);
        setUrl(null);
    };

    return (
        <>
            <a href="#" onClick={openPdf} className="text-primary text-decoration-underline">
                {invoiceNo}
            </a>
            {open && createPortal(<PDFPreviewPopup
                isOpen={open}
                onClose={close}
                isLoading={loading}
                pdfUrl={url}
                error={error}
                title={`Tax Invoice ${invoiceNo}`}
                fileName={`invoice-${invoiceNo.replace(/[^A-Za-z0-9._-]/g, "_")}.pdf`}
            />, document.body)}
        </>
    );
}
