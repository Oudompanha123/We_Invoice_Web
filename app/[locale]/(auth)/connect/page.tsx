"use client"
import 'bootstrap/dist/css/bootstrap.min.css';
import React, {useEffect, useState} from 'react';
import InvoiceList from './InvoiceList';
import {AUTHORIZE_URL, clientFetch, clientToken} from './clientApi';

const Page = () => {
    const [data, setData] = useState<any>()
    const [status, setStatus] = useState('idle')
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)   
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        clientToken().catch((err) => console.error(err))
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
            AUTHORIZE_URL(window.location.origin + "/callback"),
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

        // The code comes from our own /callback page, opened by the popup
        if (event.origin !== window.location.origin) return

        if (event.data.type === 'AUTH_SUCCESS' && event.data.code) {
            // Store token
            clientFetch('/auth/connect', {
                method: 'POST',
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    code: event.data.code
                })
            }).then(async res => {
                    const json = await res.json()
                    if (!res.ok) throw new Error(json?.status?.message || 'Connect failed')
                    return json
                })
                .then(json => {
                    sessionStorage.setItem('weInvoiceData', JSON.stringify(json.data))  
                    sessionStorage.setItem('memberId', json.data?.business_info?.member_id)
                    setData(json.data)
                    setStatus('connected')
                })
                .catch((err) => {
                    console.error(err)
                    setStatus('error')
                })

            window.removeEventListener('message', handleAuthMessage)
        }

    }

    const handleDisconnect = () => {

        clientFetch('/auth/revoke', {
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({"member_id": data?.business_info?.member_id})
        }).then(res => res.json())
        .then(json => {
            sessionStorage.removeItem("weInvoiceData")
            sessionStorage.removeItem("memberId")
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
