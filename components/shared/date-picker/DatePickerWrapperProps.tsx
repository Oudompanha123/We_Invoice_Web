'use client'

import React, { useState, useEffect, JSX } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import DatePicker from './DatePicker';

interface DatePickerWrapperProps {
    storageKey?: string;
}

/**
 * DatePickerWrapper - A wrapper component that handles URL integration for DatePicker
 * Uses App Router (next/navigation) APIs
 */
export default function DatePickerWrapper({
    storageKey = 'datepicker-default'
}: DatePickerWrapperProps): JSX.Element {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // States to hold the date values
    const [startDate, setStartDate] = useState<string | undefined>(undefined);
    const [endDate, setEndDate] = useState<string | undefined>(undefined);
    const [isInitialized, setIsInitialized] = useState(false);

    // Initialize from URL params on mount
    useEffect(() => {
        // Extract dates from URL
        const start = searchParams.get('start_date');
        const end = searchParams.get('end_date');

        if (start && end) {
            // Handle YYYYMMDD format
            setStartDate(formatDateString(start));
            setEndDate(formatDateString(end));
        }

        setIsInitialized(true);
    }, [searchParams]);

    // Helper to format dates from YYYYMMDD to YYYY-MM-DD if needed
    const formatDateString = (dateStr: string): string => {
        if (dateStr.length === 8 && !dateStr.includes('-')) {
            return `${dateStr.substring(0, 4)}-${dateStr.substring(4, 6)}-${dateStr.substring(6, 8)}`;
        }
        return dateStr;
    };

    // Handle date changes from the picker
    const handleDateChange = (newStartDate: string, newEndDate: string) => {
        // Create new URLSearchParams
        const params = new URLSearchParams(searchParams.toString());

        // Update query params
        params.set('start_date', newStartDate);
        params.set('end_date', newEndDate);

        // Use the router to update URL without full page reload
        router.push(`${pathname}?${params.toString()}`);
    };

    // Only render the actual DatePicker when initialized
    if (!isInitialized) {
        return <div className="d-inline-flex align-items-center gap-2">
            <div className="wl-date-picker-container position-relative overflow-visible">
                <input
                    className="wl-datepicker wl-datepicker-range"
                    readOnly
                    type="text"
                    value="Loading..."
                />
            </div>
        </div>;
    }

    return (
        <DatePicker
            initialStartDate={startDate}
            initialEndDate={endDate}
            onDateChange={handleDateChange}
            storageKey={storageKey}
        />
    );
}