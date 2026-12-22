'use client'

import {flexRender, Table,} from '@tanstack/react-table'
import React from "react";
import {useTranslations} from "next-intl";
import {ArrowDown, ArrowUp, ChevronDown, ChevronUp} from "lucide-react";

interface DataTableProps<TData> {
    table: Table<TData>
}

export function DataTable<TData>({table} : DataTableProps<TData>) {

    return (
        <table className="wl-responsive-table">
            <thead>
                {table.getHeaderGroups().map(headerGroup => (
                    <tr key={headerGroup.id}>
                        {headerGroup.headers.map(header => (
                            <th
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
                    <tr key={row.id} style={{height: '53px'}}>
                        {row.getVisibleCells().map(cell => (
                            <td
                                align={(cell.column.columnDef.meta as any)?.align}
                                key={cell.id}
                            >
                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}


