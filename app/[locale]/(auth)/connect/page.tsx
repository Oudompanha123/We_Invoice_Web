"use client"
import 'bootstrap/dist/css/bootstrap.min.css';
import React, {useEffect, useState} from 'react';
import InvoiceList from './InvoiceList';

const Page = () => {
    const [data, setData] = useState<any>()
    const [status, setStatus] = useState('idle')
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)   
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if(window != undefined) {
            if (sessionStorage.getItem("token")) {
                return
            }
        }

        const req = {
            client_id : "testclient",
            client_secret : "testsecret"
        }

        fetch(`${process.env.NEXT_PUBLIC_WE_INVOICE_API_URL}/openapi/api/client/v1/auth/token`, {
            method: "POST",
            body: JSON.stringify(req),
            headers: {
                "Content-Type": "application/json"
            }
        }).then(res => res.json())
            .then(data => {
                sessionStorage.setItem("token", data.data.access_token)
            })
    }, []);

    useEffect(() => {
        if(window != undefined){
            const data = sessionStorage.getItem("weInvoiceData");
            setData(JSON.parse(data!))

            setStatus(data  ? 'connected' : 'idle')
            setLoading(false)
        }
    }, [])

    const connectToEInvoice  =  () => {

        setStatus('connecting')

        const popup = window.open(
            `${process.env.NEXT_PUBLIC_WE_INVOICE_API_URL}/openapi/api/client/v1/auth/authorize?clientId=testclient&redirectUrl=${encodeURIComponent(window.location.origin + "/callback")}`,
            'E-Invoice Connect',
            'width=600,height=600'
        )

        // Set up message listener
        window.addEventListener('message', handleAuthMessage)

        // Check if popup closed
        const checkClosed = setInterval(() => {
            if (popup?.closed) {
                clearInterval(checkClosed)
                window.removeEventListener('message', handleAuthMessage)
            }
        }, 1000)
    }


    const handleAuthMessage = async (event: any) => {

        // if (event.origin !== 'https://we-invoice.com') return

        if (event.data.type === 'AUTH_SUCCESS' && event.data.code) {
            // Store token
            fetch(`${process.env.NEXT_PUBLIC_WE_INVOICE_API_URL}/openapi/api/client/v1/auth/connect`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${sessionStorage.getItem("token")}`
                },
                body: JSON.stringify({
                    code: event.data.code
                })
            }).then(res => res.json())
                .then(json => {
                    sessionStorage.setItem('weInvoiceData', JSON.stringify(json.data))  
                    sessionStorage.setItem('memberId', json.data?.business_info?.member_id)
                    setData(json.data)
                    setStatus('connected')
                })
                .catch((err) => err)

            window.removeEventListener('message', handleAuthMessage)
        }

    }

    const handleDisconnect = () => {

        fetch(`${process.env.NEXT_PUBLIC_WE_INVOICE_API_URL}/openapi/api/client/v1/auth/revoke`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${sessionStorage.getItem("token")}`
            },
            body: JSON.stringify({"member_id": data?.business_info?.member_id})
        }).then(res => res.json())
        .then(json => {
            sessionStorage.removeItem("weInvoiceData")
            setData(null)
            setStatus('idle')
        })
    }


    if (loading) {
        return <div className="d-flex justify-content-center align-items-center vw-100 vh-100">
            <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
            </div>
    }

    return (
        <div className={"d-flex justify-content-center align-items-center flex-column vw-100 mt-5"}>
            <div className="d-flex gap-2">
                <button className={"btn btn-primary"} onClick={connectToEInvoice }>
                    {status === 'idle' && 'Connect to E-Invoice'}
                    {status === 'connecting' && 'Connecting...'}
                    {status === 'connected' && 'Connected'}
                    {status === 'error' && 'Connection Failed'}
                </button>

                <button className={"btn btn-danger"} onClick={handleDisconnect}>Disconnect</button>
            </div>

            {!!data && <textarea readOnly value={JSON.stringify(data)} className={"mt-3"}></textarea>}
            
           <div className="mt-3">
            {!!data && <InvoiceList />}
           </div>
        </div>
    );
};

export default Page;
