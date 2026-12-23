"use client"
import useFetchInvoices from "@/hooks/useFetchInvoices";
import InvoiceDataList from "@/components/ui/invoices/InvoiceDataList";
import {useSearchParams} from "next/navigation";
import Skeleton from "react-loading-skeleton"; // <-- direct import
import 'react-loading-skeleton/dist/skeleton.css'; // <-- required for styles
import React from "react";

const InvoiceContainer = () => {

    const searchParams = useSearchParams();

    const {
        isLoading,
        data,
        pagination,
        counts,
        isUpdating,
    } = useFetchInvoices(searchParams);

    if (isLoading) {
        return (
            <div className="skeleton-wrapper">
                {/* Title */}
                <div style={{ marginTop: "0.2rem" }}>
                    <Skeleton height={35} width="80px" />
                </div>

                {/* Filters Row */}
                <div className="filter-row" style={{ marginTop: "1.2rem" }}>
                    <div style={{ display: "flex", gap: "1rem" }}>
                        <Skeleton height={35} width="250px" /> {/* Date Picker */}
                        <Skeleton height={35} width="150px" /> {/* Product ID Dropdown */}
                    </div>
                    <div style={{ display: "flex", gap: "1rem" }}>
                        <Skeleton height={35} width="40px" />   {/* View Settings */}
                        <Skeleton height={35} width="250px" /> {/* Search bar */}
                    </div>
                </div>

                {/* Table Header */}
                <div className="table-grid" style={{ marginTop: "1.8rem" }}>
                    {[...Array(5)].map((_, i) => (
                        <Skeleton key={i} height={35} width="100%" />
                    ))}
                </div>

                {/* Table Rows */}
                {[...Array(10)].map((_, rowIdx) => (
                    <div key={rowIdx} className="table-grid">
                        {[...Array(5)].map((_, colIdx) => (
                            <Skeleton key={colIdx} height={30} width="100%" />
                        ))}
                    </div>
                ))}

                {/* Pagination */}
                <div className="pagination">
                    <div>
                        <Skeleton height={30} width="100px" />  {/* Rows per page */}
                    </div>
                    <Skeleton height={30} width="220px" />  {/* Page controls */}
                </div>
            </div>
        );
    }

    return (
        <>
            <InvoiceDataList data={data} pagination={pagination} counts={counts} isUpdating={isUpdating}/>
        </>
    )
}

export default InvoiceContainer;
