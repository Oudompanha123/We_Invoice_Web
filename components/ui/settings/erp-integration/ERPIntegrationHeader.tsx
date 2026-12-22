"use client"
import React, {Dispatch, useEffect, useState} from "react";
import {useErpSystemStore} from "@/lib/store/store";
import {ERPSystems} from "@/types/erp-system";
import {ParamsAction, ParamsState} from "@/components/ui/settings/erp-integration/erp-system-container";
import RegisterERPSystemFormModal from "@/components/ui/settings/erp-integration/modal/RegisterERPSystemFormModal";
import {useTranslations} from "next-intl";
import {PermissionGuard} from "@/components/shared/permission-guard";
import useFetchSystemName from "@/hooks/useFetchSystemName";

interface ViewSettingProps<T> {
    dispatch: Dispatch<ParamsAction>;
    params: ParamsState;
    data?: ERPSystems[];
    children?: React.ReactNode;
}

const ERPIntegrationHeader = <T,>({ dispatch, data, params, children }: ViewSettingProps<T>) => {
    const erpSystemStore = useErpSystemStore();
    const [search, setSearch] = useState<string>(params.search_value || "");
    const t = useTranslations("Settings");
    const {systemNameData} = useFetchSystemName();

    useEffect(() => {
        setSearch(params.search_value || "");
    }, [params.search_value]);

    return(
        <>
            {erpSystemStore.open && <RegisterERPSystemFormModal/>}
            <div className="d-flex flex-wrap justify-content-between align-items-center">
                <select
                    className="wl-select-option"
                    value={params.erp_system}
                    onChange={(e) =>
                        dispatch({erp_system: e.target.value})
                    }
                >
                    <option value="">{"Product ID: All"}</option>
                    {systemNameData?.map((x) => (
                        <option key={x.id} value={x.system_name}>
                            {x.system_name}
                        </option>
                    ))}
                </select>

                <div className="d-inline-flex align-items-center gap-2">
                    {children}
                    <input
                        type="search"
                        className="form-control wl-input"
                        onChange={(e) => {
                            if (e.target.value === "") dispatch({ search_value: "" });
                            setSearch(e.target.value);
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                dispatch({ search_value: search });
                            }
                        }}
                        value={search}
                        placeholder={t("search")}
                        maxLength={100}
                    />
                    <PermissionGuard resource={"ERP_INTEGRATION"} action={"create"}>
                       <button
                           type="button"
                           className="wl-btn-primary wl-btn-action wl-icon-plus"
                           onClick={() => {
                               erpSystemStore.setOpen(true)
                               erpSystemStore.setUpdate(false)
                               erpSystemStore.setUpdateData(null)
                           }}
                       > {t("register")}
                       </button>
                   </PermissionGuard>
                </div>
            </div>
        </>
    )
}
export default ERPIntegrationHeader;
