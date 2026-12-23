"use client";

import React from "react";
import {useRouter, useSearchParams} from "next/navigation";
import {useTranslations} from "next-intl";
import {InvoiceCounts, InvoiceDirection} from "@/types/invoices";

const TABS: InvoiceDirection[] = ["all", "inbox", "sent"];

/**
 * All / Inbox / Sent. Sent: the company is the seller; Inbox: it is the customer.
 * The choice lives in the URL (?direction=) like the other filters.
 */
export default function InvoiceTabs({counts}: { counts?: InvoiceCounts }) {
    const t = useTranslations("Invoice");
    const router = useRouter();
    const searchParams = useSearchParams();
    const current = (TABS.includes(searchParams.get("direction") as InvoiceDirection)
        ? searchParams.get("direction") : "all") as InvoiceDirection;

    const select = (tab: InvoiceDirection) => {
        const params = new URLSearchParams(searchParams);
        if (tab === "all") params.delete("direction"); else params.set("direction", tab);
        params.delete("page_number"); // back to the first page of the new tab
        router.push(`?${params.toString()}`, {scroll: false});
    };

    return (
        <div className="wl-tabs-control w-100" role="tablist">
            {TABS.map((tab) => (
                <div key={tab} className="wl-tabs wl-tabs-bar">
                    <input
                        type="radio"
                        name="invoice-direction"
                        id={`invoice-tab-${tab}`}
                        checked={current === tab}
                        onChange={() => select(tab)}
                        role="tab"
                        aria-selected={current === tab}
                    />
                    <label htmlFor={`invoice-tab-${tab}`}>
                        {t(tab)} <span>{counts?.[tab] ?? 0}</span>
                    </label>
                    <div className="wl-tabs-line"/>
                </div>
            ))}
        </div>
    );
}
