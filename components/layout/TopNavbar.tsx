"use client";
import React from 'react';
import Image from "next/image";
import DropdownProfile from "@/components/layout/DropdownProfile";
import useFetchProfile from "@/hooks/useFetchProfile";
import SettingWeInvoiceContainer from "@/components/ui/settings/SettingWeInvoiceContainer";

const TopNavbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [showSetting, setShowSetting] = React.useState(false);
    const toggleDropdown = () => setIsOpen((prev) => !prev);
    const closeDropdown = () => setIsOpen(false);
    const openSettings = () => setShowSetting(true);
    const closeSettings = () => setShowSetting(false);

    const { data, isLoading, isError } = useFetchProfile();
    if (isLoading || isError) return null;

    return (
        <>
            <div className="wl-page-header">
                <div className="wl-header-content">
                    <div className="wl-header-title-container"></div>
                </div>
                <div className="wl-header-actions">
                    <div className="d-inline-flex align-items-center wl-gap-36">
                        <div className="dropdown position-relative">
                            <div onClick={toggleDropdown} className="wl-avatar wl-avatar-md wl-cursor-pointer">
                                <Image
                                    alt="profile avatar"
                                    width="24"
                                    height="24"
                                    className="loaded"
                                    src={data?.data?.profile_picture || "https://weloop.vercel.app/assets/image/peep/peep-01.svg"}
                                />
                            </div>
                            <DropdownProfile
                                profileData={data?.data}
                                isOpen={isOpen}
                                onClose={closeDropdown}
                                onOpenSettings={openSettings}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Settings Modal */}
            {showSetting && (
                <SettingWeInvoiceContainer
                    profileData={data?.data}
                    show={showSetting}
                    handleClose={closeSettings}
                />
            )}
        </>
    );
};

export default TopNavbar;
