"use client"
import React, {useEffect} from 'react';
import {useSearchParams} from "next/navigation";

const Page = () => {
    const params = useSearchParams();
    const code = params?.get("code") as string

    useEffect(() => {
        const origin = window.location.origin
        if (code && window.opener) {
            // Post message back to parent
            window.opener.postMessage({
                type: 'AUTH_SUCCESS',
                code: code
            }, origin)
            window.close()

        }
    }, [code])

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <>
                <h1 className="text-2xl font-bold mb-4">Connection Successful</h1>
                <p>You can close this window and return to the application.</p>
            </>
        </div>
    );
};

export default Page;
