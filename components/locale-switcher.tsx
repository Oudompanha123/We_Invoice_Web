import {useLocale, useTranslations} from "next-intl";
import {usePathname} from "next/navigation";
import {Dropdown} from "react-bootstrap";
import ButtonToggle from "@/components/button-toggle";
import Image from "next/image";
import {Link} from "@/i18n/navigation";

export default function LocaleSwitcher() {
    const t = useTranslations('LocaleSwitcher');
    const locale = useLocale();
    const pathname = usePathname();

    return (
        <Dropdown className={"dropdown position-relative"}>
            <Dropdown.Toggle as={ButtonToggle}>
                <span>{t(locale)}</span>
            </Dropdown.Toggle>
            <Dropdown.Menu className={"dropdown-menu wl-dropdown-menu dropdown-menu-end"}>
                <Dropdown.Item className={"wl-dropdown-item"} as={Link} href={pathname} locale={"en"}>
                    <div
                        className="d-inline-flex align-items-center gap-2"
                    >
                        <Image
                            alt="Flag Icon"
                            width={"16"}
                            height={"16"}
                            src="https://weloop.vercel.app//_next/static/media/usa.b175f50e.svg"
                        />English
                    </div>
                </Dropdown.Item>

                <Dropdown.Item className={"wl-dropdown-item"} as={Link} href={pathname} locale={"km"} >
                    <div
                        className="d-inline-flex align-items-center gap-2"
                    >
                        <Image
                            alt="Flag Icon"
                            width={"16"}
                            height={"16"}
                            src="https://weloop.vercel.app//_next/static/media/cambodia.d6cf66d9.svg"
                        />ភាសាខ្មែរ
                    </div>
                </Dropdown.Item>

            </Dropdown.Menu>
        </Dropdown>
    )
}
