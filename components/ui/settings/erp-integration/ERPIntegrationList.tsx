"use client";
import React, {Dispatch, useEffect, useMemo, useState} from "react";
import ERPIntegrationHeader from "@/components/ui/settings/erp-integration/ERPIntegrationHeader";
import {ERPSystems} from "@/types/erp-system";
import PaginationSetting from "@/components/shared/PaginationSetting";
import {useTableSettings} from "@/hooks/use-table-settings";
import {
    ColumnOrderState,
    getCoreRowModel,
    OnChangeFn,
    SortingState,
    useReactTable,
    VisibilityState
} from "@tanstack/react-table";
import {columns, defaultSettings} from "@/components/ui/settings/erp-integration/columns";
import {SettingDataTable} from "@/components/shared/SettingDataTable";
import {ParamsAction, ParamsState} from "@/components/ui/settings/erp-integration/erp-system-container";
import ERPSystemRowAction from "@/components/ui/settings/erp-integration/ERPSystemRowAction";
import {Pagination} from "@/types/api";
import {useTranslations} from "next-intl";
import ErpDetails from "@/components/ui/settings/erp-integration/erp-details";
import {useERPDetails} from "@/lib/store";
import {ViewSettings} from "@/components/shared/ViewSettings";
import Image from "next/image";

interface ERPIntegrationListProps {
    data: ERPSystems[] | undefined;
    pagination: Pagination | undefined;
    dispatch: Dispatch<ParamsAction>;
    params: ParamsState;
}

const emptyArray: never[] = [];

const ERPIntegrationList = ({ data, pagination, dispatch, params }: ERPIntegrationListProps) => {
    const [isMounted, setIsMounted] = useState(false)
    const t = useTranslations("Settings");
    const tTable = useTranslations("Table.erp");
    const erpDetailsStore = useERPDetails();
    const [sorting, setSorting] = useState<SortingState>([]);

    useEffect(() => {
        setIsMounted(true)

        return () => {
            erpDetailsStore.setOpen(false)
            erpDetailsStore.setData(null)
            setIsMounted(false)
        }
    }, [])

    const {
        settings,
        updateSettings,
        resetSettings
    } = useTableSettings({
        tableId: 'erp-system-table-v2', // v2: API Key column replaces Registration Date by default
        defaults: defaultSettings
    })

    const handleVisibilityChange: OnChangeFn<VisibilityState> = (updaterOrValue) => {
        const newState = typeof updaterOrValue === 'function'
            ? updaterOrValue(settings.columnVisibility)
            : updaterOrValue

        updateSettings({ columnVisibility: newState })
    }

    // Add column order handler
    const handleColumnOrderChange: OnChangeFn<ColumnOrderState> = (updaterOrValue) => {
        const newState = typeof updaterOrValue === 'function'
            ? updaterOrValue(settings.columnOrder)
            : updaterOrValue

        updateSettings({ columnOrder: newState })
    }

    const defaultColumns = useMemo(()=>columns(tTable), [tTable]);

    const onSortingChange: OnChangeFn<SortingState> = (updaterOrValue) => {
        setSorting(updaterOrValue)
        // @ts-ignore
        const x = updaterOrValue()[0]
        dispatch({sort_columns: `${x.id}:${x.desc ? 'desc' : 'asc'}`})
    };

    const table = useReactTable({
        data: data || emptyArray,
        columns: defaultColumns,
        state: {
            columnVisibility: settings.columnVisibility,
            columnOrder: settings.columnOrder,
            sorting: sorting,
            pagination: settings.pagination,
        },
        onColumnVisibilityChange: handleVisibilityChange,
        onColumnOrderChange: handleColumnOrderChange,
        onSortingChange: onSortingChange,
        getCoreRowModel: getCoreRowModel(),
        enableSorting: true,
        enableMultiSort: true,
        manualPagination: true,
        enableSortingRemoval: false,
    });

    if(!isMounted) {
        return null
    }

    return (
        <>
            <div className={`wl-modal-setting-info-wrapper gap-3${erpDetailsStore.open ? " wl-erp-details-scroll" : ""}`}>
                {erpDetailsStore.open ? <ErpDetails /> :
                    <>
                        <div className="wl-page-header">
                            <div className="wl-header-content">
                                <div className="wl-header-title-container"></div>
                                <nav aria-label="breadcrumb" className="wl-breadcrumb">
                                    <ol className="breadcrumb mb-0">
                                        <li className="breadcrumb-item active">{t("erp_integration")}</li>
                                    </ol>
                                </nav>
                            </div>
                        </div>
                        <div className="w-100 h-100 d-flex flex-column gap-4 overflow-hidden p-1">
                            <ERPIntegrationHeader dispatch={dispatch} data={data} params={params}>
                                <ViewSettings
                                    settings={defaultSettings}
                                    table={table}
                                    onReset={resetSettings}
                                />
                            </ERPIntegrationHeader>
                            <div className="h-100 d-flex flex-column gap-4 overflow-hidden">
                                <div className="wl-table-container">
                                    {
                                        data?.length == 0 ? (
                                            <div className="h-100 d-flex justify-content-center align-items-center">
                                                <div className="d-flex flex-column justify-content-center align-items-center gap-3 wl-width-235">
                                                    <Image
                                                        width={70}
                                                        height={70}
                                                        src={"data:image/svg+xml,%3csvg%20width='70'%20height='70'%20viewBox='0%200%2018%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M1.8374%2012.4256V4.03479C1.8374%202.6637%202.55865%201.96387%203.90833%201.96387H14.0916C15.4412%201.96387%2016.1625%202.6637%2016.1625%204.03479V12.4256C16.1625%2013.7896%2015.4484%2014.4965%2014.1058%2014.4965H13.0061C12.7776%2014.7036%2012.4562%2014.8821%2012.0563%2015.0392L12.999%2015.4534C13.5917%2015.6891%2013.4988%2016.6031%2012.7347%2016.6031H5.26514C4.50104%2016.6031%204.41534%2015.7034%205.00092%2015.4534L5.90784%2015.0464C5.51508%2014.8893%205.20801%2014.7036%204.98663%2014.4965H3.90118C2.55151%2014.4965%201.8374%2013.7896%201.8374%2012.4256ZM3.37274%2011.4758C3.37274%2011.9543%203.57983%2012.14%204.03687%2012.14H13.963C14.42%2012.14%2014.6271%2011.9543%2014.6271%2011.4758V4.16333C14.6271%203.68488%2014.42%203.49921%2013.963%203.49921H4.03687C3.57983%203.49921%203.37274%203.68488%203.37274%204.16333V11.4758ZM5.15802%209.11926C4.96521%209.11926%204.83667%208.99072%204.83667%208.79791C4.83667%208.61224%204.96521%208.49799%205.15802%208.49799H9.84973C10.0354%208.49799%2010.1639%208.61224%2010.1639%208.79791C10.1639%208.99072%2010.0354%209.11926%209.84973%209.11926H5.15802ZM5.15802%2010.4047C4.96521%2010.4047%204.83667%2010.2761%204.83667%2010.0833C4.83667%209.89764%204.96521%209.77625%205.15802%209.77625H8.50006C8.67859%209.77625%208.81427%209.89764%208.81427%2010.0833C8.81427%2010.2761%208.67859%2010.4047%208.50006%2010.4047H5.15802ZM12.8561%2013.7538C13.1275%2013.7538%2013.356%2013.5253%2013.356%2013.254C13.356%2012.9897%2013.1275%2012.7612%2012.8561%2012.7612C12.5848%2012.7612%2012.3563%2012.9897%2012.3563%2013.254C12.3563%2013.5253%2012.5848%2013.7538%2012.8561%2013.7538Z'%20fill='url(%23paint0_linear_750_13924)'/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_750_13924'%20x1='9'%20y1='0'%20x2='9'%20y2='18'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23A0C4FF'/%3e%3cstop%20offset='1'%20stop-color='%23BDB2FF'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e"}
                                                        alt=""
                                                    />
                                                    {/*data:image/svg+xml,%3csvg%20width='70'%20height='70'%20viewBox='0%200%2018%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M1.8374%2012.4256V4.03479C1.8374%202.6637%202.55865%201.96387%203.90833%201.96387H14.0916C15.4412%201.96387%2016.1625%202.6637%2016.1625%204.03479V12.4256C16.1625%2013.7896%2015.4484%2014.4965%2014.1058%2014.4965H13.0061C12.7776%2014.7036%2012.4562%2014.8821%2012.0563%2015.0392L12.999%2015.4534C13.5917%2015.6891%2013.4988%2016.6031%2012.7347%2016.6031H5.26514C4.50104%2016.6031%204.41534%2015.7034%205.00092%2015.4534L5.90784%2015.0464C5.51508%2014.8893%205.20801%2014.7036%204.98663%2014.4965H3.90118C2.55151%2014.4965%201.8374%2013.7896%201.8374%2012.4256ZM3.37274%2011.4758C3.37274%2011.9543%203.57983%2012.14%204.03687%2012.14H13.963C14.42%2012.14%2014.6271%2011.9543%2014.6271%2011.4758V4.16333C14.6271%203.68488%2014.42%203.49921%2013.963%203.49921H4.03687C3.57983%203.49921%203.37274%203.68488%203.37274%204.16333V11.4758ZM5.15802%209.11926C4.96521%209.11926%204.83667%208.99072%204.83667%208.79791C4.83667%208.61224%204.96521%208.49799%205.15802%208.49799H9.84973C10.0354%208.49799%2010.1639%208.61224%2010.1639%208.79791C10.1639%208.99072%2010.0354%209.11926%209.84973%209.11926H5.15802ZM5.15802%2010.4047C4.96521%2010.4047%204.83667%2010.2761%204.83667%2010.0833C4.83667%209.89764%204.96521%209.77625%205.15802%209.77625H8.50006C8.67859%209.77625%208.81427%209.89764%208.81427%2010.0833C8.81427%2010.2761%208.67859%2010.4047%208.50006%2010.4047H5.15802ZM12.8561%2013.7538C13.1275%2013.7538%2013.356%2013.5253%2013.356%2013.254C13.356%2012.9897%2013.1275%2012.7612%2012.8561%2012.7612C12.5848%2012.7612%2012.3563%2012.9897%2012.3563%2013.254C12.3563%2013.5253%2012.5848%2013.7538%2012.8561%2013.7538Z'%20fill='url(%23paint0_linear_750_13924)'/%3e%3cdefs%3e%3clinearGradient%20id='paint0_linear_750_13924'%20x1='9'%20y1='0'%20x2='9'%20y2='18'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23ECECEC'/%3e%3cstop%20offset='0.732283'%20stop-color='white'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e*/}

                                                    <div className="d-flex flex-column wl-gap-2">
                                                        <span className="wl-title-md text-center">No ERP system to show</span>
                                                        <label className="wl-body-sm opacity-50 text-center">
                                                            Register an ERP system or products to start syncing your invoices.
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <SettingDataTable
                                                table={table}
                                                rowActions={(data) =>
                                                    <ERPSystemRowAction row={data}/>
                                                }
                                                onRowClick={(row) => {
                                                    erpDetailsStore.setData(row.original);
                                                    erpDetailsStore.setOpen(true);
                                                }}
                                            />
                                        )
                                    }
                                </div>
                                {
                                    data?.length == 0 ? (
                                        <div className="mt-auto py-1">
                                            <div className="wl-pagination">
                                                <span style={{marginTop: "32px"}}/>
                                            </div>
                                        </div>
                                    ) : (
                                        <PaginationSetting
                                            data={pagination}
                                            page={(number, size) =>
                                                dispatch({ page_number: number, page_size: size })
                                            }
                                        />
                                    )
                                }
                            </div>
                        </div>
                    </>
                }
            </div>
        </>
    )
}
export default ERPIntegrationList;
