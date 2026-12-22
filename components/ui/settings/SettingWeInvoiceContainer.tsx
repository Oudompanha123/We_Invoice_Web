import React from "react";
import {Modal} from "react-bootstrap";
import cn from "clsx";
import {SettingNavEnum} from "@/utils/enum";
import {SettingNavIcon} from "@/components/ui/settings/SettingNavIcon";
import {useSettingStore} from "@/lib/store/store";
import {ProfileData} from "@/types/myprofile";
import ProfileContainer from "@/components/ui/settings/myprofile/ProfileContainer";
import ERPSystemContainer from "@/components/ui/settings/erp-integration/erp-system-container";
import {useERPDetails} from "@/lib/store";
import {useTranslations} from "next-intl";

const SettingNav = [
    {
        id: 1,
        navs: [
            {
                id: 1,
                name: SettingNavEnum.MY_PROFILE || "My Profile",
                icon: SettingNavIcon.MyProfileNavIcon
            },
            {
                id: 2,
                name: SettingNavEnum.ERP_INTEGRATION || "ERP Integration",
                icon: SettingNavIcon.ERPIntegrationNavIcon
            }
        ]
    }
]

const SettingWeInvoiceContainer = ({ profileData, show, handleClose }: { profileData: ProfileData | undefined, show: boolean, handleClose: () => void }) => {
    const activeNav = useSettingStore();
    const erpDetailsStore = useERPDetails();
    const translationsErp = useTranslations("Settings");
    return (
        <Modal show={show} dialogClassName="modal-dialog modal-dialog-centered wl-modal-setting-wrapper">
            <div
                className=" wl-modal-content wl-modal-setting-content height-custom-settings-modal "
            >
                <div className="wl-modal-setting-sidebar">
                    <div className="wl-modal-setting-sidebar-header">
                        <span className="wl-modal-setting-sidebar-title">{translationsErp("settings")}</span>
                    </div>
                    {
                        SettingNav.map((item) => (
                            <div key={item.id} className="wl-modal-setting-sidebar-menu">
                                {
                                    item.navs.map((nav) => (
                                        <ul key={nav.id}>
                                            <li className={cn("settings-sidebar-padding-custom wl-sidebar-item", {"wl-active": activeNav.isActive === nav.name})}
                                                key={nav.id}
                                                onClick={() => {
                                                    if (nav.name === SettingNavEnum.ERP_INTEGRATION) {
                                                        // // Reset ERP form state before opening the tab
                                                        erpDetailsStore.setOpen(false);
                                                        erpDetailsStore.setData(null);
                                                    }
                                                    activeNav.setIsActive(nav.name);
                                                }}
                                            >
                                                {nav.icon()}
                                                <span className="wl-sidebar-item-title" style={{width: "100%", paddingLeft: "7px"}}>
                                                    {nav.name === SettingNavEnum.ERP_INTEGRATION ? translationsErp("erp_integration") : translationsErp("my_profile")}
                                                </span>
                                            </li>
                                        </ul>
                                    ))
                                }
                            </div>
                        ))
                    }
                </div>

                <div className="position-absolute top-0 end-0 mx-2 p-1 rounded-circle d-flex align-items-center justify-content-center"
                    style={{width: "30px", height: "30px", cursor: "pointer"}} onClick={handleClose}>
                    <svg
                        data-bs-dismiss="modal"
                        viewBox="0 0 24 24"
                        className="w-75 h-75"
                    >
                        <path
                            d="M4.81916 19.4822C4.42024 19.0926 4.42951 18.4061 4.81916 18.0257L10.5247 12.3109L4.81916 6.6053C4.42951 6.22492 4.42024 5.54768 4.81916 5.13948C5.21809 4.74055 5.89533 4.74983 6.28498 5.13948L11.9905 10.845L17.6961 5.13948C18.095 4.74983 18.7537 4.74983 19.1619 5.14875C19.5701 5.5384 19.5609 6.21565 19.1712 6.6053L13.4656 12.3109L19.1712 18.0257C19.5609 18.4154 19.5609 19.0833 19.1619 19.4822C18.763 19.8905 18.095 19.8812 17.6961 19.4915L11.9905 13.786L6.28498 19.4915C5.89533 19.8812 5.22737 19.8812 4.81916 19.4822Z"
                        />
                    </svg>
                </div>
                {activeNav.isActive === SettingNavEnum.MY_PROFILE && <ProfileContainer profileData={profileData!}/>}
                {activeNav.isActive === SettingNavEnum.ERP_INTEGRATION && <ERPSystemContainer/>}
            </div>
        </Modal>
    )
}

export default SettingWeInvoiceContainer
