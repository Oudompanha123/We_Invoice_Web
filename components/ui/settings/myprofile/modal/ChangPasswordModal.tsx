import React, {useState} from "react";
import profileService, {changePassword} from "@/services/profile.service";
import {useMutation} from "@tanstack/react-query";
import Image from "next/image";
import {Controller, useForm} from "react-hook-form";
import toast from "react-hot-toast";
import {useTranslations} from "next-intl";

interface ChangePasswordModalProps {
    show: boolean;
    onHide: () => void;
}
const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ show, onHide }) => {

    const t = useTranslations("Settings");
    const [loading, setLoading] = useState(false);

    const { control, handleSubmit, formState: { errors } } = useForm<changePassword>({
        defaultValues: {
            old_password: "",
            new_password: "",
            confirm_password: ""
        }
    });


    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false
    });

    const { mutate: changePasswordMutation } = useMutation({
        mutationFn: (data : changePassword) => profileService.changePassword(data),
        onSuccess: () => {
            setLoading(false);
            toast.dismiss()
            toast.success(t("password_changed"));
            onHide();
        },
        onError: (error) => {
            setLoading(false);
            toast.dismiss()
            toast.error(error.message.toString());
        }
    });

    const handleChangePassword = (data: changePassword) => {
        if (data.new_password !== data.confirm_password) {
            toast.error(t("passwords_do_not_match"));
            return;
        }
        setLoading(true);
        changePasswordMutation(data);
    };

    if (!show) return null;

    return (
        <>
            <div className="modal d-block" tabIndex={-1} role="dialog">
                <div className="modal-dialog modal-dialog-centered wl-max-width-385">
                    <div className="modal-content wl-modal-content d-flex flex-column">
                        <div className="wl-modal-header d-flex justify-content-center align-items-center p-3 mt-2">
                            <figure>
                                <Image
                                    width="48"
                                    height="48"
                                    src="/assets/common/page/wl-password.svg"
                                    alt="Password Change Image"
                                />
                            </figure>
                        </div>
                        <div className="wl-modal-body d-flex justify-content-center align-items-center flex-column wl-gap-12 px-3">
                            <span className="wl-title-md">{t("change_password")}</span>
                            <span className="wl-body-sm text-center">
                                {t("use_password_at_least_15_characters_or_8")}
                                <span className="d-block">{t("characters_with_letters_and_numbers")}</span>
                            </span>
                        </div>
                        <div className="d-flex flex-column gap-3 p-3 mt-2">
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">
                                    {t("enter_current_password")}<span className="wl-input-required">*</span>
                                </span>
                                <div className="wl-position-relative">
                                    <Controller
                                        name="old_password"
                                        control={control}
                                        rules={{required: t("current_password_is_required")}}
                                        render={({ field }) => (
                                            <>
                                                <span
                                                    style={{position: "absolute", transform: "translate(40%,30%)", color: "#555"}}
                                                    className="wl-mr-1"
                                                    onClick={() => setShowPasswords({...showPasswords, current: !showPasswords.current})}
                                                >
                                                    {showPasswords.current ? (
                                                        <>
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                                 fill="currentColor" className="bi bi-unlock-fill"
                                                                 viewBox="0 0 16 16">
                                                                <path
                                                                    d="M11 1a2 2 0 0 0-2 2v4a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h5V3a3 3 0 0 1 6 0v4a.5.5 0 0 1-1 0V3a2 2 0 0 0-2-2"/>
                                                            </svg>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                                 fill="currentColor" className="bi bi-lock-fill"
                                                                 viewBox="0 0 16 16">
                                                                <path
                                                                    d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2m3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2"/>
                                                            </svg>
                                                        </>
                                                    )}
                                                </span>
                                                <input
                                                    {...field}
                                                    type={showPasswords.current ? "text" : "password"}
                                                    className="wl-icon-inp w-100"
                                                    placeholder={t("current_password")}
                                                />
                                            </>
                                        )}
                                    />

                                    <span
                                        className="wl-eye-icon"
                                        onClick={() => setShowPasswords({...showPasswords, current: !showPasswords.current})}>
                                    </span>
                                </div>
                                {errors.old_password && (
                                    <span style={{ color: 'red' }}>{errors.old_password.message?.toString()}</span>
                                )}
                            </div>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">
                                    {t("enter_a_new_password")}<span className="wl-input-required">*</span>
                                </span>
                                <div className="wl-position-relative">
                                    <Controller
                                        name="new_password"
                                        control={control}
                                        rules={{
                                            validate: {
                                                required: (value) =>
                                                    value && value.trim() !== "" || t("new_password_is_required"),
                                                minLength: (value) =>
                                                    value.length >= 8 || t("password_must_be_at_least_8"),
                                                containsDigit: (value) =>
                                                    /\d/.test(value) || t("password_must_contain_at_least_one_digit"),
                                                containsLowercase: (value) =>
                                                    /[a-z]/.test(value) || t("password_must_contain_at_least_one_lowercase_letter"),
                                                containsUppercase: (value) =>
                                                    /[A-Z]/.test(value) || t("password_must_contain_at_least_one_uppercase_letter"),
                                                containsSpecialChar: (value) =>
                                                    /[@#$%^&+=!]/.test(value) || t("password_must_contain_at_least_one_special_character"),
                                                noWhitespace: (value) =>
                                                    !/\s/.test(value) || t("password_cannot_contain_whitespace")
                                            }
                                        }}
                                        render={({ field, fieldState: { error } }) => (
                                            <>
                                                <span
                                                    style={{position: "absolute", transform: "translate(40%,30%)", color: "#555"}}
                                                    className="wl-mr-1"
                                                    onClick={() => setShowPasswords({...showPasswords, new: !showPasswords.new})}
                                                >
                                                    {showPasswords.new ? (
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                             fill="currentColor" className="bi bi-unlock-fill"
                                                             viewBox="0 0 16 16">
                                                            <path
                                                                d="M11 1a2 2 0 0 0-2 2v4a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h5V3a3 3 0 0 1 6 0v4a.5.5 0 0 1-1 0V3a2 2 0 0 0-2-2"/>
                                                        </svg>
                                                    ) : (
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                             fill="currentColor" className="bi bi-lock-fill"
                                                             viewBox="0 0 16 16">
                                                            <path
                                                                d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2m3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2"/>
                                                        </svg>
                                                    )}
                                                </span>
                                                <input
                                                    {...field}
                                                    type={showPasswords.new ? "text" : "password"}
                                                    className="wl-icon-inp w-100"
                                                    placeholder={t("new_password")}
                                                />
                                            </>
                                        )}
                                    />

                                    <span
                                        className="wl-eye-icon"
                                        onClick={() => setShowPasswords({...showPasswords, new: !showPasswords.new})}>
                                    </span>
                                </div>
                                {errors.new_password && (
                                    <span style={{ color: 'red' }}>{errors.new_password.message?.toString()}</span>
                                )}
                            </div>
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">
                                    {t("confirm_new_password")}<span className="wl-input-required">*</span>
                                </span>
                                <div className="wl-position-relative">
                                    <Controller
                                        name="confirm_password"
                                        control={control}
                                        rules={{
                                            required: t("please_confirm_new_password"),
                                            validate: (value, context) => {
                                                if (value !== context.new_password) {
                                                    return t("confirm_password_dose_not_match");
                                                }
                                                return true;
                                            }
                                        }}
                                        render={({ field }) => (
                                            <>
                                                <span
                                                    style={{position: "absolute", transform: "translate(40%,30%)", color: "#555"}}
                                                    className="wl-mr-1"
                                                    onClick={() => setShowPasswords({...showPasswords, confirm: !showPasswords.confirm})}
                                                >
                                                    {showPasswords.confirm ? (
                                                        <>
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                                 fill="currentColor" className="bi bi-unlock-fill"
                                                                 viewBox="0 0 16 16">
                                                                <path
                                                                    d="M11 1a2 2 0 0 0-2 2v4a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h5V3a3 3 0 0 1 6 0v4a.5.5 0 0 1-1 0V3a2 2 0 0 0-2-2"/>
                                                            </svg>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                                 fill="currentColor" className="bi bi-lock-fill"
                                                                 viewBox="0 0 16 16">
                                                                <path
                                                                    d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2m3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2"/>
                                                            </svg>
                                                        </>
                                                    )}
                                                </span>
                                                <input
                                                    {...field}
                                                    type={showPasswords.confirm ? "text" : "password"}
                                                    className="wl-icon-inp w-100"
                                                    placeholder={t("confirm_new_password")}
                                                />
                                            </>
                                        )}
                                    />

                                    <span
                                        className="wl-eye-icon"
                                        onClick={() => setShowPasswords({...showPasswords, confirm: !showPasswords.confirm})}>
                                    </span>
                                </div>
                                {errors.confirm_password && (
                                    <span style={{ color: 'red' }}>{errors.confirm_password.message?.toString()}</span>
                                )}
                            </div>
                        </div>
                        <div className="d-flex justify-content-end align-items-center gap-2 p-3">
                            <button type="button" className="wl-btn-primary-text" onClick={onHide}>
                                {t("cancel")}
                            </button>
                            <button type="button" className="wl-btn-primary" onClick={handleSubmit(handleChangePassword)} disabled={loading}> 
                                {loading ? (
                                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                ) : t("change_password")}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop show" onClick={onHide}></div>
        </>
    );
};

export default ChangePasswordModal;
