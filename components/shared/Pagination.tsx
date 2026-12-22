"use client"
import cn from 'clsx'
import {usePathname, useRouter, useSearchParams} from "next/navigation";
import React, {ChangeEvent} from "react";
import {Pagination} from "@/types/api";
import {useTranslations} from "next-intl";

const CustomPagination = ({data}: { data: Pagination | undefined }) => {
    const {
        last,
        first,
        size,
        empty,
        total_pages = 0,
        current_page = 0,
        current_total_elements,
        total_elements ,
    } = data || {};

    const showPage = data && !empty;

    const router = useRouter();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const t = useTranslations("Pagination");

    const handleChangePageSize = (e: ChangeEvent<HTMLSelectElement>) => {
        const params = new URLSearchParams(searchParams);
        params.set('page_number', "0");
        params.set('page_size', e.target.value);
        router.push(`${pathname}?${params.toString()}`);
    }

    return (
        <div className="mt-auto py-1">
            <div className="wl-pagination">
                <div className="wl-menu-option-wrapper">
                    <span className="wl-menu-title">{t("page_rows")}</span>
                    <div className="dropdown dropup">
                        <select
                            defaultValue={searchParams.get("page_size") ?? size}
                            className="wl-dropdown-toggle wl-toggle-outline"
                            onChange={handleChangePageSize}
                        >
                            {[10, 25, 50, 100].map((item) => (
                                <option key={item}>{t(`${item}`)}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <span className="wl-page-number">
                    {/*10 of 20*/}
                    {showPage ? `${current_page + 1} of ${total_pages}` : '0 of 0'}
                </span>

                <div className="wl-navigation-wrapper">
                    <button
                        type="button"
                        className={cn("wl-navigation-button", {"disabled": first})}
                        onClick={() => {
                            const params = new URLSearchParams(searchParams);
                            params.set('page_number', "0");
                            router.push(`${pathname}?${params.toString()}`);
                        }}
                    >
                        <span className="wl-navigation-icon wl-navigation-last"></span>
                    </button>

                    <button
                        type="button"
                        className={cn("wl-navigation-button", {"disabled": first})}
                        onClick={() => {
                            const params = new URLSearchParams(searchParams);
                            params.set('page_number', String(current_page - 1));
                            router.push(`${pathname}?${params.toString()}`);
                        }}
                    >
                        <span className="wl-navigation-icon wl-navigation-previous"></span>
                    </button>

                    <button
                        disabled={last}
                        type="button"
                        className={cn("wl-navigation-button", {"disabled": last})}
                        onClick={() => {
                            const params = new URLSearchParams(searchParams);
                            params.set('page_number', String(current_page + 1));
                            router.push(`${pathname}?${params.toString()}`);
                        }}
                    >
                        <span className="wl-navigation-icon wl-navigation-next"></span>
                    </button>

                    <button
                        disabled={last}
                        type="button"
                        className={cn("wl-navigation-button", {"disabled": last})}
                        onClick={() => {
                            const params = new URLSearchParams(searchParams);
                            params.set('page_number', String(total_pages - 1));
                            router.push(`${pathname}?${params.toString()}`);
                        }}
                    >
                        <span className="wl-navigation-icon wl-navigation-first"></span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CustomPagination;
