import {useAuth} from "@/lib/context";
import {useCallback} from "react";

export const usePermission = () => {
    const { hasPermission, checkPermissions } = useAuth();

    const can = useCallback((resource: string, action: string): boolean => {
        return hasPermission(resource, action);
    }, [hasPermission]);

    const canAll = useCallback((permissionList: Array<[string, string]>): boolean => {
        return checkPermissions(permissionList);
    }, [checkPermissions]);

    const canAny = useCallback((permissionList: Array<[string, string]>): boolean => {
        return permissionList.some(([resource, action]) => hasPermission(resource, action));
    }, [hasPermission]);

    const forResource = useCallback((resource: string) => {
        return {
            isReadOnly: !hasPermission(resource, '*'),
            canView: hasPermission(resource, 'view'),
            canCreate: hasPermission(resource, 'create'),
            canEdit: hasPermission(resource, 'edit') || hasPermission(resource, 'update'),
            canDelete: hasPermission(resource, 'delete'),
            canManage: hasPermission(resource, 'manage'),
            can: (action: string) => hasPermission(resource, action)
        };
    }, [hasPermission]);

    return {
        can,
        canAll,
        canAny,
        forResource
    };

}
