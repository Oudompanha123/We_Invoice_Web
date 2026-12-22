"use client";
import {signOut} from "next-auth/react";
import {ProfileData} from "@/types/myprofile";
import {useRef} from "react";
import Image from "next/image";
import {useTranslations} from "next-intl";
import LocaleSwitcher from "@/components/locale-switcher";
import {formatPhoneNumber} from "@/utils/phone-number-format";
import ClickOutside from "@/components/click-outside";

interface Props {
    profileData?: ProfileData;
    isOpen: boolean;
    onClose: () => void;
    onOpenSettings: () => void;
}

const DropdownProfile = ({ profileData, isOpen, onClose, onOpenSettings }: Props) => {
    const translationDropDown = useTranslations("Dropdown");
    const dropdownRef = useRef<HTMLDivElement>(null);

    const handleLogout = () => {
        if (confirm("Do you really want to Logout?")) {
            signOut({ callbackUrl: "/login" });
        }
    };

    return (
        <>
            {
                isOpen && (
                    <ClickOutside active={isOpen} onClick={onClose} ref={dropdownRef}>
                        <div className="position-absolute nav-profile-custom"
                             style={{top: "36px", right: 0, zIndex: 99}}>
                            <div className=" wl-content ">
                                <div className="wl-page-header">
                                    <div className="wl-header-actions">
                                        <div className="d-inline-flex align-items-center wl-gap-36">
                                            <div>
                                                <div className="wl-profile-dropdown-wrapper">
                                                    <div className="wl-profile-header">
                                                        <figure>
                                                            <Image
                                                                width={"0"}
                                                                height={"0"}
                                                                className="wl-profile-image"
                                                                src={profileData?.profile_picture || 'https://weloop.vercel.app/assets/image/peep/peep-01.svg'}
                                                                alt="Profile Image"
                                                            />
                                                        </figure>

                                                        <div className="d-flex flex-column gap-1">
                                                        <span className="wl-profile-fullname">
                                                            {profileData?.company_name}
                                                        </span>
                                                            {/*<span className="wl-profile-contact">+855 91-224-241</span>*/}
                                                            <span className="wl-profile-contact">
                                                                {profileData?.mobile_number ? formatPhoneNumber(profileData.mobile_number) : ''}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="wl-profile-body">
                                                        <div className="wl-profile-menu"
                                                             onClick={() => {
                                                                 onClose(); // close dropdown
                                                                 onOpenSettings(); // open modal
                                                             }}
                                                        >
                                                            <span className="wl-profile-menu-icon wl-icon-setting"></span>
                                                            <span style={{width: "100%"}}>{translationDropDown("setting")}</span>
                                                        </div>

                                                        <div className="wl-profile-menu">
                                                            <div className="d-inline-flex align-items-center">
                                                                <span className="wl-profile-menu-icon wl-icon-globe"></span>
                                                                <span>{translationDropDown("languages")}</span>
                                                            </div>

                                                            <LocaleSwitcher/>
                                                        </div>
                                                    </div>
                                                    <div className="wl-profile-footer">
                                                    <span
                                                        className="wl-profile-footer-title"
                                                        onClick={handleLogout}
                                                    >
                                                        {translationDropDown("log_out")}
                                                    </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ClickOutside>
                )
            }
        </>
    )
}
export default DropdownProfile;
