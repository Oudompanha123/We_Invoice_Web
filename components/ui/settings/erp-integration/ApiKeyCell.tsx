"use client";

import React from "react";
import toast from "react-hot-toast";
import {Copy} from "lucide-react";
import {useTranslations} from "next-intl";

/** The API key shortened to fit the column ("AIzaSyC..."), with a button that copies the whole key. */
export default function ApiKeyCell({value}: { value?: string | null }) {
    const t = useTranslations("Settings");
    if (!value) return null;

    const copy = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigator.clipboard.writeText(value)
            .then(() => toast.success(t("api_key_copy")))
            .catch(() => toast.error(t("failed_to_copy_api_key")));
    };

    return (
        <span className="d-inline-flex align-items-center gap-2">
            <span title={value}>{value.length > 7 ? `${value.slice(0, 7)}...` : value}</span>
            <button
                type="button"
                className="btn btn-link p-0 border-0 lh-1 text-body"
                onClick={copy}
                aria-label="Copy API key"
                title="Copy API key"
            >
                <Copy size={14}/>
            </button>
        </span>
    );
}
