"use client"

import { useEffect, useState } from "react"
import InvoiceItem from "./InvoiceItem"
import { clientFetch } from "./clientApi"

const InvoiceList = () => {

    const [invoiceList, setInvoiceList] = useState<any[]>([])

    useEffect(() => {
        clientFetch('/documents', {
            headers: {
                "x-member-id": sessionStorage.getItem("memberId") || ""
            }
        })
            .then(res => res.json())
            .then(data => {
                setInvoiceList(data?.data?.content || [])
            })
            .catch((err) => console.error(err))
    }, [])

    return (
        <div className="table-responsive container-fluid">
            <h3>Invoice List</h3>
        
            <table>
                <thead>
                    <tr>
                        <th>Invoice Number</th>
                        <th>Invoice ID</th>
                        <th>Invoice Date</th>
                        <th>Invoice Amount</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    { invoiceList.length > 0 && invoiceList.map((invoice) => (
                        <InvoiceItem key={invoice.documentId} invoice={invoice} />
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default InvoiceList
