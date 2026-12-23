"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import {useTranslations} from "next-intl";

/** Searches as you type (after a short pause) or on Enter; the value lives in the URL as search_value. */
const SEARCH_DELAY_MS = 400;

const SearchValue = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const current = searchParams.get("search_value") ?? "";
    const [searchValue, setSearchValue] = useState(current);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const t = useTranslations("Settings");

    // Follow the URL (back/forward, links that set search_value)
    useEffect(() => {
        setSearchValue(current);
    }, [current]);

    useEffect(() => () => {
        if (timer.current) clearTimeout(timer.current);
    }, []);

    const updateSearchParams = (value: string) => {
        if (timer.current) clearTimeout(timer.current);
        const trimmed = value.trim();
        if (trimmed === current) return; // nothing new to search

        const params = new URLSearchParams(searchParams);
        params.set("page_number", "0");
        if (trimmed === "") {
            params.delete("search_value");
        } else {
            params.set("search_value", trimmed);
        }
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);
        if (timer.current) clearTimeout(timer.current);

        // Cleared (e.g. the clear icon): show everything again at once
        if (value === "") {
            updateSearchParams("");
            return;
        }
        timer.current = setTimeout(() => updateSearchParams(value), SEARCH_DELAY_MS);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        updateSearchParams(searchValue);
    };

    return (
        <form onSubmit={handleSubmit} role="search">
            <input
                type="search"
                id="search-2"
                name="search_value"
                value={searchValue}
                maxLength={100}
                placeholder={t("search")}
                aria-label={t("search")}
                onChange={handleChange}
            />
        </form>
    );
};

export default SearchValue;
