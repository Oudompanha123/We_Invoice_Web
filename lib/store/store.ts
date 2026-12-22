import {create} from "zustand/react";
import {SettingNavEnum} from "@/utils/enum";

export const useLoginStore = create<{
    userId?: string
    setUserId: (userId?: string) => void
}>(set => ({
    userId: '',
    setUserId: (userId?: string) => set((state) => ({...state, userId})),
}));

export const useSettingStore = create<{
    isActive: string,
    setIsActive: (isActive: string) => void
}>(set => ({
    isActive: SettingNavEnum.MY_PROFILE,
    setIsActive: (isActive: string) => set((state) => ({...state, isActive})),
}));

export const useErpSystemStore = create<{
    open: boolean,
    // btn: boolean,
    // automatic: boolean,
    updateData: any,
    isUpdate: boolean,
    setOpen: (open: boolean) => void
    // setBtn: (btn: boolean) => void
    // setAutomatic: (automatic: boolean) => void
    setUpdate: (isUpdate: boolean) => void
    setUpdateData: (updateData: any) => void
}>(set => ({
    open: false,
    // btn: false,
    updateData: {},
    isUpdate: false,
    // automatic: true,
    setOpen: (open: boolean) => set((state): any => ({...state, open})),
    // setBtn: (btn: boolean) => set((state): any => ({...state, btn})),
    // setAutomatic: (automatic: boolean) => set((state): any => ({...state, automatic})),
    setUpdate: (isUpdate: boolean) => set((state): any => ({...state, isUpdate})),
    setUpdateData: (updateData: any) => set((state): any => ({...state, updateData})),
}));