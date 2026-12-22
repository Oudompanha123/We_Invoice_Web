import { useState, useEffect } from 'react'
import type {
    VisibilityState,
    SortingState,
    PaginationState,
    ColumnOrderState
} from '@tanstack/react-table'

export interface TableSettings {
    columnVisibility: VisibilityState
    sorting: SortingState
    pagination: PaginationState
    columnOrder: ColumnOrderState
}

export type UpdateSettingsFunction = (settings: Partial<TableSettings>) => void

interface UseTableSettingsOptions {
    tableId: string
    defaults: TableSettings
}

export function useTableSettings({ tableId, defaults }: UseTableSettingsOptions) {
    const [settings, setSettings] = useState<TableSettings>(defaults)

    useEffect(() => {
        const saved = localStorage.getItem(`table-settings-${tableId}`)
        if (saved) {
            try {
                const parsedSettings = JSON.parse(saved)
                setSettings(parsedSettings)
            } catch (error) {
                console.error('Failed to parse table settings:', error)
                setSettings(defaults)
            }
        }
    }, [tableId, defaults])

    const updateSettings = (newSettings: Partial<TableSettings>) => {
        setSettings(current => {
            const updated = { ...current, ...newSettings }
            localStorage.setItem(`table-settings-${tableId}`, JSON.stringify(updated))
            return updated
        })
    }

    const resetSettings = () => {
        setSettings(defaults)
        localStorage.removeItem(`table-settings-${tableId}`)
    }

    return {
        settings,
        updateSettings,
        resetSettings
    } as const
}
