"use client";

import React, {useState} from "react";
import {Copy, RefreshCw, Send} from "lucide-react";
import dayjs from "dayjs";
import toast from "react-hot-toast";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import erpSystemService from "@/services/erp-system.service";
import {useERPDetails} from "@/lib/store";
import {WebhookDelivery, WebhookTestResult} from "@/types/erp-system";

const STATUS_CLASS: Record<WebhookDelivery["status"], string> = {
    DELIVERED: "wl-badge-guide wl-badge-guide-paid",
    PENDING: "wl-badge-guide wl-badge-guide-progress",
    FAILED: "wl-badge-guide wl-badge-guide-rejected",
};

const when = (iso?: string | null) => (iso ? dayjs(iso).format("DD-MMM-YYYY HH:mm:ss") : "");

/**
 * Webhook: We-Invoice POSTs invoice.received / invoice.updated to the ERP's Webhook URL when another
 * company sends this company an invoice. Calls are signed with the API key (X-WeInvoice-Signature).
 */
export default function WebhookSection() {
    const queryClient = useQueryClient();
    const erpDetailsStore = useERPDetails();
    const erp = erpDetailsStore.data;
    const [testResult, setTestResult] = useState<WebhookTestResult | null>(null);
    const id = erp?.id as number;

    const deliveries = useQuery({
        queryKey: ["erp-webhook-deliveries", id],
        queryFn: () => erpSystemService.getWebhookDeliveries(id),
        enabled: !!id,
        refetchInterval: 15_000, // retries happen in the background
    });

    const regenerate = useMutation({
        mutationFn: () => erpSystemService.regenerateApiKey(id),
        onSuccess: (updated) => {
            if (updated) erpDetailsStore.setData(updated);
            queryClient.invalidateQueries({queryKey: ["erp-system"]}).then(r => r);
            toast.success("New API key created. Give it to the ERP: webhooks are now signed with it.");
        },
        onError: (e: any) => toast.error(e?.message || "Could not create a new API key"),
    });

    const test = useMutation({
        mutationFn: () => erpSystemService.sendWebhookTest(id),
        onSuccess: (r) => setTestResult(r),
        onError: (e: any) => {
            setTestResult(null);
            toast.error(e?.message || "Could not send the test event");
        },
    });

    const retry = useMutation({
        mutationFn: (deliveryId: number) => erpSystemService.retryWebhookDelivery(id, deliveryId),
        onSuccess: () => {
            toast.success("Queued again: it will be sent within a few seconds.");
            queryClient.invalidateQueries({queryKey: ["erp-webhook-deliveries", id]}).then(r => r);
        },
        onError: (e: any) => toast.error(e?.message || "Could not retry"),
    });

    const copy = (text?: string) => {
        if (!text) return;
        navigator.clipboard.writeText(text)
            .then(() => toast.success("Copied to clipboard"))
            .catch(() => toast.error("Failed to copy"));
    };

    const confirmRegenerate = () => {
        if (window.confirm("Create a new API key? Webhooks are signed with the new key straight away, so the ERP must be updated with it.")) {
            regenerate.mutate();
        }
    };

    return (
        <div className="border-0 mb-4">
            <h4 className="mb-2">Webhook</h4>
            <p className="wl-body-sm text-muted mb-4">
                When another company sends this company an invoice, We-Invoice POSTs it to the Webhook URL
                (<code>invoice.received</code>, then <code>invoice.updated</code> when its status changes).
                Each call is signed with the API key in the <code>X-WeInvoice-Signature</code> header.
            </p>

            <div className="mb-4">
                <label className="form-label text-muted mb-1">Webhook URL</label>
                <div className="text-break">
                    {erp?.api_endpoint
                        ? <span className="text-monospace">{erp.api_endpoint}</span>
                        : <span className="text-muted">Not set: enter it as API Endpoint below.</span>}
                </div>
            </div>

            <div className="mb-4">
                <label className="form-label text-muted mb-1">API key (signing secret)</label>
                <div className="d-flex align-items-center gap-2">
                    {/* The key on one line (cut with "..." when narrow) with its copy button inside the box */}
                    <div className="d-flex align-items-center gap-2 border rounded px-2 flex-grow-1"
                         style={{minWidth: 0, height: 36, background: "#F8F9FA"}}>
                        <span className="text-truncate flex-grow-1"
                              style={{minWidth: 0, fontFamily: "monospace", fontSize: 13}}
                              title={erp?.api_key ?? ""}>
                            {erp?.api_key}
                        </span>
                        <button type="button"
                                className="btn btn-link p-0 border-0 lh-1 flex-shrink-0 d-inline-flex"
                                onClick={() => copy(erp?.api_key)}
                                aria-label="Copy API key" title="Copy API key">
                            <Copy size={16} className="text-primary"/>
                        </button>
                    </div>
                    <button type="button"
                            className="wl-btn-primary-outline flex-shrink-0 d-inline-flex align-items-center gap-1 text-nowrap"
                            style={{height: 36, padding: "0 12px"}}
                            onClick={confirmRegenerate}
                            disabled={regenerate.isPending}>
                        <RefreshCw size={14}/>{regenerate.isPending ? "Creating..." : "Regenerate"}
                    </button>
                </div>
            </div>

            <div className="mb-4">
                <button type="button" className="wl-btn-primary" onClick={() => test.mutate()}
                        disabled={!erp?.api_endpoint || test.isPending}>
                    <Send size={14} className="me-1"/>{test.isPending ? "Sending..." : "Send test event"}
                </button>
                {testResult && (
                    <div className={`mt-2 wl-body-sm ${testResult.delivered ? "text-success" : "text-danger"}`} role="status">
                        {testResult.delivered
                            ? `Delivered: the ERP answered HTTP ${testResult.status_code} in ${testResult.duration_ms} ms.`
                            : `Not delivered: ${testResult.error}`}
                    </div>
                )}
            </div>

            <label className="form-label text-muted mb-1">Recent deliveries</label>
            {deliveries.data?.length ? (
                <div className="table-responsive">
                    <table className="table table-sm align-middle wl-body-sm mb-0">
                        <thead>
                        <tr>
                            <th>Event</th>
                            <th>Status</th>
                            <th>Attempts</th>
                            <th>Created</th>
                            <th>Result</th>
                            <th/>
                        </tr>
                        </thead>
                        <tbody>
                        {deliveries.data.map((d) => (
                            <tr key={d.id}>
                                <td><code>{d.event_type}</code></td>
                                <td><span className={`badge ${STATUS_CLASS[d.status]}`}>{d.status}</span></td>
                                <td>{d.attempts}</td>
                                <td>{when(d.created_at)}</td>
                                <td className="text-break" style={{maxWidth: 260}}>
                                    {d.status === "DELIVERED" && `HTTP ${d.last_status_code ?? ""} · ${when(d.delivered_at)}`}
                                    {d.status !== "DELIVERED" && (d.last_error ?? (d.attempts === 0 ? "Waiting to be sent" : ""))}
                                    {d.status === "PENDING" && d.next_attempt_at && d.attempts > 0 && ` · next try ${when(d.next_attempt_at)}`}
                                </td>
                                <td>
                                    {d.status === "FAILED" && (
                                        <button type="button" className="btn btn-sm btn-link p-0"
                                                onClick={() => retry.mutate(d.id)} disabled={retry.isPending}>
                                            Retry
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="wl-body-sm text-muted">
                    {deliveries.isLoading ? "Loading..." : "No webhook events yet."}
                </div>
            )}
        </div>
    );
}
