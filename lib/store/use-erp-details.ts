import { create } from "zustand";
import {ERPSystems} from "@/types/erp-system";

interface ERPDetailsState {
    data: ERPSystems | null
    open: boolean;
    setOpen: (newOpen: boolean) => void;
    setData: (data: ERPSystems | null) => void;
}

export const useERPDetails = create<ERPDetailsState>()(
    (set) => ({
        data: {} as ERPSystems,
        open: false,
        setOpen: (newOpen) =>
            set(() => ({
                open: newOpen,
            })),
        setData: (data: ERPSystems | null) =>
            set(() => ({
                data: data,
            })),
    })
);
