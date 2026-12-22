"use client";
import React, { ChangeEvent } from "react";
import {Pagination} from "@/types/api";
import cn from "clsx";

const PaginationSetting = ({
    data,
    page
}:{
    data: Pagination | undefined;
    page: (page_number?: number, page_size?: number) => void;
}) => {
    const {
        last,
        first,
        size,
        empty,
        total_pages = 0,
        current_page = 0,
        current_total_elements,
        total_elements ,
    } = data ?? {};

    const showPage = data && !empty;

    const handleChangePageSize = (e: ChangeEvent<HTMLSelectElement>) => {
        e.preventDefault();
        page(0, Number(e.target.value));
    };

    return (
        <div className="mt-auto py-1">
            <div className="wl-pagination">
                <div className="wl-menu-option-wrapper">
                    <span className="wl-menu-title">Page rows</span>
                    <div className="dropdown dropup">
                        <select
                            defaultValue={size}
                            className="wl-dropdown-toggle wl-toggle-outline"
                            onChange={handleChangePageSize}
                        >
                            {[10, 25, 50, 100].map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <span className="wl-page-number">
                    {/*10 of 20*/}
                    {showPage ? `${current_total_elements} of ${total_elements}` : '0 of 0'}
                </span>

                <div className="wl-navigation-wrapper">
                    <button
                        type="button"
                        className={cn("wl-navigation-button", {"disabled": first})}
                        onClick={() => !first && page(0, size)}
                    >
                        <span className="wl-navigation-icon wl-navigation-last"></span>
                    </button>

                    <button
                        type="button"
                        className={cn("wl-navigation-button", {"disabled": first})}
                        onClick={() => !first && page(current_page - 1, size)}
                    >
                        <span className="wl-navigation-icon wl-navigation-previous"></span>
                    </button>

                    <button
                        disabled={last}
                        type="button"
                        className={cn("wl-navigation-button", {"disabled": last})}
                        onClick={() => !last && page(current_page + 1, size)}
                    >
                        <span className="wl-navigation-icon wl-navigation-next"></span>
                    </button>

                    <button
                        disabled={last}
                        type="button"
                        className={cn("wl-navigation-button", {"disabled": last})}
                        onClick={() => !last && page(total_pages - 1, size)}
                    >
                        <span className="wl-navigation-icon wl-navigation-first"></span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PaginationSetting;
