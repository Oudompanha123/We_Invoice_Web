"use client"

import { useEffect, useState } from "react"
import InvoiceItem from "./InvoiceItem"

const InvoiceList = () => {

    const [invoiceList, setInvoiceList] = useState<any[]>([])

    useEffect(() => {
        fetch(`${process.env.NEXT_PUBLIC_WE_INVOICE_API_URL}/openapi/api/client/v1/documents`,{
            headers: {
                "Authorization": `Bearer ${sessionStorage.getItem("token")}`,
                "x-member-id": sessionStorage.getItem("memberId") || ""
            }   
        })
            .then(res => res.json())
            .then(data => { 
                console.log(data, "DD")
                setInvoiceList(data?.data?.content || [])
            })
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
