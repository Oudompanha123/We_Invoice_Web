import ConfirmDeleteModal from "@/components/ui/settings/erp-integration/modal/ConfirmDeleteModal";
import React from "react";
import {Row} from "@tanstack/react-table";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {ERPSystems} from "@/types/erp-system";
import toast from "react-hot-toast";
import erpSystemService from "@/services/erp-system.service";
import {useTranslations} from "next-intl";
import {useERPDetails} from "@/lib/store";
import {Permission} from "@/components/shared/permission";

interface DataTableRowActionsProps<TData> {
    row: Row<TData>;
}

export default function ERPSystemRowAction<TData>({ row }: DataTableRowActionsProps<TData>) {

    const queryClient = useQueryClient();
    const erpDetailsStore = useERPDetails();
    const data = row.original as ERPSystems;
    const [showDeleteDialog, setShowDeleteDialog] = React.useState(false);
    const t = useTranslations("Settings");

    const { mutate: deleteErpSystem, isPending: isDeleting } = useMutation({
        mutationFn: async (id: number | string) => {
            return await erpSystemService.deleteErpSystem(id);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['erp-system']}).then(r => r);
            setShowDeleteDialog(false);
        },
        onError: (error: any) => toast.error(error?.message || t("something_wrong")),
    });

    const handleDelete = (id: number | string) => {
        deleteErpSystem(id);
    };

    // function handleMakeCopy(e: React.MouseEvent<HTMLButtonElement>) {
    //     e.stopPropagation();
    //     const apiKey = data.api_key;
    //
    //     if (!apiKey) {
    //         toast.error(t("api_key_is_empty"));
    //         return;
    //     }
    //
    //     navigator.clipboard.writeText(apiKey)
    //         .then(() => {
    //             toast.success(t("api_key_copy"));
    //         })
    //         .catch((err) => {
    //             toast.error(t("failed_to_copy_api_key"));
    //         });
    // }

    return (
        <>
            <button
                type="button"
                data-bs-toggle="modal"
                data-bs-target="#EditERPSystemFormModalId"
                className="wl-btn-primary-outline wl-btn-sm wl-position-relative"
                onClick={() => {
                    erpDetailsStore.setData(data);
                    erpDetailsStore.setOpen(true);
                }}
            ><span className="wl-icon wl-icon-pen"></span>
            </button>
            <Permission resource="ERP_INTEGRATION" action="delete" hideCompletely={false}>
                <button
                    type="button"
                    className="wl-btn-danger-outline wl-btn-sm wl-position-relative"
                    onClick={() => setShowDeleteDialog(true)}
                >
                    <span className="wl-icon wl-icon-trash"></span>
                </button>

                <ConfirmDeleteModal
                    isOpen={showDeleteDialog}
                    setIsOpen={setShowDeleteDialog}
                    handleClickDelete={() => handleDelete(data?.id!)}
                    isDeleting={isDeleting}
                />
            </Permission>
        </>
    );
}
