import React, {useMemo, useState} from 'react'
import {Table} from '@tanstack/react-table'
import {Modal} from "react-bootstrap";
import {TableSettings} from "@/hooks/use-table-settings";
import {useTranslations} from "next-intl";

interface ViewSettingsProps<T> {
    table: Table<T>
    onReset: () => void
    settings: TableSettings
}

export function ViewSettings<T>({ table, settings, onReset }: ViewSettingsProps<T>) {
    const t = useTranslations("Settings");
    const [isOpen, setIsOpen] = useState(false)
    const [selectedColumn, setSelectedColumn] = useState<string | null>(null)
    const [loading, setLoading] = useState<boolean>(false);
    const [tempColumnOrder, setTempColumnOrder] = useState<string[]>(
        table.getState().columnOrder
    )
    // Get current visibility state when opening the dropdown
    const [tempVisibility, setTempVisibility] = useState(() => {
        const currentVisibility = {} as Record<string, boolean>
        table.getAllColumns().forEach(column => {
            if (column.getCanHide()) {
                currentVisibility[column.id] = column.getIsVisible()
            }
        })
        return currentVisibility
    })

    const moveColumn = (direction: 'up' | 'down') => {
        if (!selectedColumn) return

        const newOrder = [...tempColumnOrder]
        const currentIndex = newOrder.indexOf(selectedColumn)

        if (direction === 'up' && currentIndex > 0) {
            const temp = newOrder[currentIndex - 1]
            newOrder[currentIndex - 1] = newOrder[currentIndex]
            newOrder[currentIndex] = temp
            setTempColumnOrder(newOrder)
        } else if (direction === 'down' && currentIndex < newOrder.length - 1) {
            const temp = newOrder[currentIndex + 1]
            newOrder[currentIndex + 1] = newOrder[currentIndex]
            newOrder[currentIndex] = temp
            setTempColumnOrder(newOrder)
        }
    }

    const handleCancel = () => {
        setTempColumnOrder(table.getState().columnOrder)
        setTempVisibility(table.getState().columnVisibility)
        setSelectedColumn(null)
        setIsOpen(false)
    }

    const handleSave = () => {
        setLoading(true);
        table.setColumnOrder(tempColumnOrder);
        table.setColumnVisibility(tempVisibility);
        setSelectedColumn(null);
        setIsOpen(false);
        setLoading(false);
    }

    const handleSelectAll = (checked: boolean) => {
        const newVisibility = {}as Record<string, boolean>
        table.getAllColumns().forEach(column => {
            if (column.getCanHide()) {
                newVisibility[column.id] = checked
            }
        })
        setTempVisibility(newVisibility)
    }

    // Check if all columns are currently visible
    const isAllSelected = useMemo(() => {
        return Object.values(tempVisibility).every(Boolean)
    }, [tempVisibility])

    const handleOpen = () => {
        // Reset temp states to current table state
        setTempVisibility(() => {
            const currentVisibility = {} as Record<string, boolean>
            table.getAllColumns().forEach(column => {
                if (column.getCanHide()) {

                    currentVisibility[column.id] = column.getIsVisible()
                }
            })
            return currentVisibility
        })
        setTempColumnOrder(table.getState().columnOrder)
        setIsOpen(true)
    }

    // New function to handle reset in the UI only
    const handleReset = () => {
        setTempVisibility(settings.columnVisibility)
        setTempColumnOrder(settings.columnOrder)
    }
    
    return (
        <>
            <button
                type="button"
                className="wl-btn-primary-outline"
                onClick={handleOpen}
            >
                <svg width="16" height="16" viewBox="0 0 16 16">
                    <path
                        d="M3.20399 13.6972C1.95703 13.6972 1.29123 13.0426 1.29123 11.8013V4.9515C1.29123 3.71018 1.95703 3.05566 3.20399 3.05566H12.7904C14.0373 3.05566 14.7031 3.71582 14.7031 4.9515V11.8013C14.7031 13.037 14.0373 13.6972 12.7904 13.6972H3.20399ZM3.3112 12.4389H5.37066V4.31391H3.3112C2.81467 4.31391 2.54948 4.56217 2.54948 5.08127V11.6715C2.54948 12.1906 2.81467 12.4389 3.3112 12.4389ZM6.58377 12.4389H9.41059V4.31391H6.58377V12.4389ZM12.6832 4.31391H10.6237V12.4389H12.6832C13.174 12.4389 13.4449 12.1906 13.4449 11.6715V5.08127C13.4449 4.56217 13.174 4.31391 12.6832 4.31391Z"
                        fill="#171717"
                    />
                </svg>
            </button>

            {
                isOpen && (
                    <>
                        <div className="modal d-block" tabIndex={-1} role="dialog">
                            <Modal show={isOpen} onHide={() => setIsOpen(false)}
                                   dialogClassName="modal-dialog modal-dialog-centered wl-width-360">
                                <div
                                    className="modal-content wl-modal-content wl-menu-compact d-flex flex-column"
                                >
                                    <div className="wl-page-header wl-menu-compact-header">
                                        <div className="wl-header-content">
                                            <div className="wl-header-title-container">
                                                <span className="wl-title-sm">{t("view_setting")}</span>
                                            </div>
                                        </div>
                                        <div className="wl-header-actions">
                                            <div className="d-inline-flex align-items-center gap-2">
                                                <button
                                                    className="wl-btn-primary-text"
                                                    type="button"
                                                    onClick={handleCancel}
                                                >
                                                    {t("cancel")}
                                                </button>
                                                <button className="wl-btn-primary-outline"
                                                        onClick={() => {
                                                            handleReset()
                                                        }}
                                                >
                                                    {t("reset")}
                                                </button>
                                                <button className="wl-btn-primary" onClick={handleSave} disabled={loading}>
                                                    {loading ? (
                                                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                                    ) : (
                                                        t("save")
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="wl-list d-flex flex-column">
                                        <ul className="wl-list-header">
                                            <li className="px-2">
                                                <div
                                                    className="d-flex align-items-center"
                                                >
                                                    <label
                                                        className="wl-button-md"
                                                        style={{display: "flex", justifyContent: "center", alignItems: "center"}}
                                                    >
                                                    <input
                                                        type="checkbox"
                                                        checked={isAllSelected}
                                                        onChange={(e) => handleSelectAll(e.target.checked)}
                                                    />
                                                    <span>{t("display_all")}</span>
                                                    </label>
                                                </div>
                                            </li>
                                        </ul>
                                        {tempColumnOrder.map(columnId => {
                                            const column = table.getColumn(columnId)
                                            if (!column?.getCanHide()) return null
                                            return (
                                                <ul key={columnId}>
                                                    <li>
                                                        <div
                                                            className={"d-flex align-items-center"}
                                                            onClick={() => setSelectedColumn(columnId)}
                                                            style={{cursor: 'pointer'}}
                                                        >
                                                            <label
                                                                style={{display: "flex", justifyContent: "center", alignItems: "center", cursor: 'pointer'}}
                                                            >
                                                                <input
                                                                    data-id={columnId}
                                                                    data-id2={tempVisibility[columnId]}
                                                                    type="checkbox"
                                                                    checked={tempVisibility[columnId]}
                                                                    onClick={(e) => e.stopPropagation()}
                                                                    onChange={(e) => {
                                                                        setTempVisibility(prev => ({
                                                                            ...prev,
                                                                            [columnId]: e.target.checked
                                                                        }))
                                                                    }}
                                                                />
                                                                <span>{column?.columnDef.header as string}</span>
                                                            </label>
                                                        </div>
                                                    </li>
                                                </ul>
                                            )
                                        })}
                                    </div>
                                </div>
                            </Modal>
                        </div>
                        <div className="modal-backdrop show"></div>
                    </>
                )
            }
        </>
    )
}
