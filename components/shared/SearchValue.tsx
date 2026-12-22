"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { isNullOrWhiteSpace } from "typescript-string-operations";
import {useTranslations} from "next-intl";

const SearchValue = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const [searchValue, setSearchValue] = useState(searchParams.get("search_value") ?? "");
    const t = useTranslations("Settings");

    const updateSearchParams = (value: string) => {
        const params = new URLSearchParams(searchParams);
        params.set("page_number", "0");

        if (isNullOrWhiteSpace(value)) {
            params.delete("search_value");
        } else {
            params.set("search_value", value);
        }

        router.push(`${pathname}?${params.toString()}`);
    };

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);

        // If the input is cleared using the clear icon, immediately update the URL
        if (value === "") {
            updateSearchParams("");
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        updateSearchParams(searchValue);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="search"
                id="search-2"
                name="search_value"
                value={searchValue}
                maxLength={100}
                placeholder={t("search")}
                onInput={handleInput}
                onChange={(e) => setSearchValue(e.target.value)}
            />
        </form>
    );
};

export default SearchValue;
