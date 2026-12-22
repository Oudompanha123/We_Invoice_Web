"use client";
import React, {useEffect, useState} from 'react';
import {Copy} from "lucide-react";
import ErpUpdateForm from "@/components/ui/settings/erp-integration/erp-update-form";
import {useERPDetails} from "@/lib/store";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import erpSystemService from "@/services/erp-system.service";
import toast from "react-hot-toast";

const ErpDetails = () => {
    const queryClient = useQueryClient();
    const [copied, setCopied] = useState({ id: false, secret: false, api_key: false });
    const erpData = useERPDetails(state => state.data);

    const [apiData, setApiData] = useState({
        clientId: erpData?.client_id,
        clientSecret: erpData?.client_secret,
        fullClientSecret: "",
    });

    const {mutate: generateApiKey, isPending} = useMutation({
        mutationFn: (id: number) => erpSystemService.generateApiKey(id),
        onSuccess: async (data) => {
            setApiData({
                clientId: data.client_id,
                clientSecret: data.client_secret,
                fullClientSecret: data.client_secret,
            });

            await queryClient.invalidateQueries({queryKey: ["erp-system"]});
        },
        onError: (error) => {
            toast.error(error.message || "Error generating API key");
        }
    });

    const copyToClipboard = (text: any, field: any) => {
        navigator.clipboard.writeText(text);
        setCopied({ ...copied, [field]: true });

        // Reset the copied state after 2 seconds
        setTimeout(() => {
            setCopied({ ...copied, [field]: false });
        }, 2000);
    };

    const generateNewApiKey = () => {
        // In a real app, this would call your backend API to generate new keys
        const confirmed = window.confirm("Are you sure you want to generate a new API key?");
        if (!confirmed) return;

        generateApiKey(erpData?.id!);
    };

    return (
        <div
            style={{ overflow: "auto", padding: "5px 5px 25px 5px" }}
            className="container mt-4"
        >
            <div className="border-0">
                <h4 className="mb-4">API Keys</h4>

                <div className={"w-50"}>
                    {
                        (apiData.clientId && apiData.clientId)  && (
                            <>
                                {/* Client ID Section */}
                                <div className="mb-4">
                                    <label className="form-label text-muted mb-1">Client ID</label>
                                    <div>
                                        <span className="text-monospace">{apiData.clientId}</span>
                                        {apiData.clientId && <button
                                            className="btn btn-sm btn-link p-0 ps-2"
                                            onClick={() => copyToClipboard(apiData.clientId, "id")}
                                        >
                                            <Copy size={18} className="text-primary"/>
                                        </button>}
                                    </div>
                                    {copied.id && <small className="text-success" style={{ color: 'green' }}>Copied!</small>}
                                </div>

                                {/* Client Secret Section */}
                                <div className="mb-4">
                                    <label className="form-label text-muted mb-1">Client Secret</label>
                                    <div>
                                        <span className="text-monospace">{apiData.clientSecret}</span>
                                        {apiData.fullClientSecret && <button
                                            className="btn btn-sm btn-link p-0 ps-2"
                                            onClick={() => copyToClipboard(apiData.fullClientSecret, "secret")}
                                        >
                                            <Copy size={18} className="text-primary"/>
                                        </button>}
                                    </div>
                                    {copied.secret && <small className="text-success" style={{ color: 'green' }}>Copied!</small>}

                                </div>
                            </>
                        )
                    }
                    {/* Generate New API Key Button */}
                    <div className="mb-4">
                        <button
                            className="wl-btn-primary"
                            onClick={generateNewApiKey}
                        >
                            {isPending ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                                    <span className="">Loading...</span>
                                </>
                            ) : "Generate New API Key"}

                        </button>
                    </div>
                </div>
            </div>
            <div className="border-0">
                <h4 className="mb-4">Webhook Signing Secrets</h4>

                <div className={""}>
                    <div className="mb-4">
                        <label className="form-label text-muted mb-1">Secret key</label>
                        <div>
                            <span className="text-monospace">{erpData?.api_key}</span>
                            <button
                                className="btn btn-sm btn-link p-0 ps-2"
                                onClick={() => copyToClipboard(erpData?.api_key, "api_key")}
                            >
                                <Copy size={18} className="text-primary"/>
                            </button>
                        </div>
                        {copied.api_key && <small className="text-success" style={{ color: 'green' }}>Copied!</small>}
                    </div>
                    {/* Generate New API Key Button */}
                </div>
            </div>
            {/* Client Callback API Integration */}
            <div className="border-0">
                <ErpUpdateForm />
            </div>
        </div>
    );
};

export default ErpDetails;
