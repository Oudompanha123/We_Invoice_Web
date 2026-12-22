"use client"
import useFetchErpSystem from "@/hooks/useFetchErpSystem";
import ERPIntegrationList from "@/components/ui/settings/erp-integration/ERPIntegrationList";
import Skeleton from "react-loading-skeleton"; // <-- direct import
import 'react-loading-skeleton/dist/skeleton.css'; // <-- required for styles
import React, {useReducer} from "react";

const initialState = {
    erp_system: "",
    search_value: "",
    page_number: 0,
    page_size: 10,
    sort_columns: '',
};

export type ParamsState = typeof initialState;
export type ParamsAction = Partial<ParamsState>;

const reducer = (state: ParamsState, action: ParamsAction) => {
    return { ...state, ...action };
};

const ERPSystemContainer = () => {

    const [params, dispatch] = useReducer(reducer, initialState);

    const {
        isLoading,
        data,
        pagination,
    } = useFetchErpSystem(params);

    if (isLoading) {
        return (
            <div className="skeleton-wrapper-settings">
                {/* Title */}
                <div style={{ marginTop: "1rem" }}>
                    <Skeleton height={35} width="100px" />
                </div>

                {/* Filters Row */}
                <div className="filter-row" style={{ marginTop: "1.5rem" }}>
                    <div style={{ display: "flex", gap: "1rem" }}>
                        <Skeleton height={35} width="120px" /> {/* Date Picker */}
                    </div>
                    <div style={{ display: "flex", gap: "1rem" }}>
                        <Skeleton height={35} width="40px" />   {/* View Settings */}
                        <Skeleton height={35} width="220px" /> {/* Search bar */}
                        <Skeleton height={35} width="80px" /> {/* Product ID Dropdown */}
                    </div>
                </div>

                {/* Table Header */}
                <div className="table-grid" style={{ marginTop: "1.5rem" }}>
                    {[...Array(3)].map((_, i) => (
                        <Skeleton key={i} height={35} width="100%" />
                    ))}
                </div>

                {/* Table Rows */}
                {[...Array(4)].map((_, rowIdx) => (
                    <div key={rowIdx} className="table-grid">
                        {[...Array(3)].map((_, colIdx) => (
                            <Skeleton key={colIdx} height={30} width="100%" />
                        ))}
                    </div>
                ))}

                {/* Pagination */}
                {/*<div className="pagination-settings">*/}
                {/*    <div>*/}
                {/*        <Skeleton height={30} width="100px" />  /!* Rows per page *!/*/}
                {/*    </div>*/}
                {/*    <Skeleton height={30} width="220px" />  /!* Page controls *!/*/}
                {/*</div>*/}
            </div>
        );
    }
    return (
        <>
            <ERPIntegrationList data={data} pagination={pagination} dispatch={dispatch} params={params}/>
        </>
    )
}

export default ERPSystemContainer;
