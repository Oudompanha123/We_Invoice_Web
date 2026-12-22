"use client"

import {usePermission} from "@/hooks/use-permission";

interface PermissionProps {
    resource: string;
    action: string;
    children: React.ReactNode;
    fallback?: React.ReactNode;
    hideCompletely?: boolean;
}


export const Permission: React.FC<PermissionProps> = ({
                                                                    resource,
                                                                    action,
                                                                    children,
                                                                    fallback = null,
                                                                    hideCompletely = false
                                                                }) => {
    const { can } = usePermission();

    const hasPermission = can(resource, action);

    if (hasPermission) {
        return <>{children}</>;
    }

    if (hideCompletely) {
        return null;
    }

    return <>{fallback}</>;
};