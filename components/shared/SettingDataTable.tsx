"use client"
import {flexRender, Row, Table,} from "@tanstack/react-table";
import React from "react";
import {useTranslations} from "next-intl";
import {ArrowDown, ArrowUp, ChevronDown, ChevronUp} from "lucide-react";

interface DataTableProps<TData> {
    table: Table<TData>,
    rowActions?: (data: Row<TData>) => React.ReactNode,
    onRowClick?: (row: Row<TData>) => void,
}

export function SettingDataTable<TData>({table, rowActions, onRowClick} : DataTableProps<TData>) {
    return (
        <table
            style={{width: "100%", tableLayout: "fixed", borderCollapse: "collapse"}}
        >
            <thead>
            {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                        <th
                            style={{
                                backgroundColor: "#fff",
                                minHeight: "44px",
                                textAlign: "left",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                position: "sticky",
                                top: 0,
                                zIndex: 1
                            }}
                            key={header.id}
                            className={(header.column.columnDef.meta as any | string)?.headerClass}
                        >
                            <div className="d-inline-flex align-items-center gap-1">

                                {!header.isPlaceholder && flexRender(
                                    header.column.columnDef.header,
                                    header.getContext()
                                )}

                                {header.column.getCanSort() && (
                                    <button
                                        onClick={header.column.getToggleSortingHandler()}
                                        className="p-0 bg-transparent border-0 cursor-pointer"
                                        style={{color: '#737373', marginRight: '5px'}}
                                        type="button"
                                    >
                                        {{
                                            asc: <ChevronUp size={14} />,
                                            desc: <ChevronDown size={14} />
                                        }[header.column.getIsSorted() as string] ?? <ChevronDown size={14} />}
                                    </button>
                                )}

                            </div>
                        </th>
                    ))}
                </tr>
            ))}
            </thead>
            <tbody>
                {table.getRowModel().rows.map(row => (
                    <tr key={row.id} onClick={() => onRowClick ? onRowClick(row) : undefined}>
                        {row.getVisibleCells().map(cell => (
                            <td key={cell.id}
                                style={{
                                    minHeight: '44px',
                                    verticalAlign: "middle",
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                }}
                            >
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </td>
                        ))}
                        <td onClick={(e) => e.stopPropagation()}>
                            <div
                                className="d-flex align-items-center justify-content-end gap-2 p-1"
                                style={{transform: "translateX(-10px)"}}
                            >
                                {flexRender(rowActions, row)}
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}
