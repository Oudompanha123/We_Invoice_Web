import React, { useEffect, useRef, useState } from "react";
import { ProfileData } from "@/types/myprofile";
import ChangPasswordModal from "@/components/ui/settings/myprofile/modal/ChangPasswordModal";
import useFetchProfile from "@/hooks/useFetchProfile";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ProfileService from "@/services/profile.service";
import { profileSchema } from "@/validators/profile.schema";
import { z } from "zod";
import {Controller, useForm} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import Image from "next/image";
import {NumericFormat} from "react-number-format";
import {useTranslations} from "next-intl";

type ProfileFormData = z.infer<typeof profileSchema>;

const ProfileContainer = ({ profileData }: { profileData: ProfileData }) => {
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [showModal, setShowModal] = useState<boolean>(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [profilePicture, setProfilePicture] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const queryClient = useQueryClient();
    const [originalProfile, setOriginalProfile] = useState<ProfileFormData | null>(null);
    const t = useTranslations("Settings");
    const [loading, setLoading] = useState<boolean>(false);
    const translationValidation = useTranslations("Validation");

    const { data, isLoading, isError } = useFetchProfile();

    const {
        control,
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors },
    } = useForm<ProfileFormData>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            full_name: "",
            company_name: "",
            user_email: "",
            mobile_number: "",
            user_id: "",
        },
    });

    useEffect(() => {
        if (data?.data) {
            const formattedProfile: ProfileFormData = {
                full_name: data.data.full_name || "",
                company_name: data.data.company_name || "",
                user_email: data.data.user_email || "",
                mobile_number: data.data.mobile_number || "",
                user_id: data.data.user_id || "",
            };
            setOriginalProfile(formattedProfile);
            reset(formattedProfile);
            setProfilePicture(data.data.profile_picture || null);
        }
    }, [data, reset]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            const file = event.target.files[0];
            setSelectedFile(file);
            setProfilePicture(URL.createObjectURL(file));
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const { mutateAsync: updateProfileMutation } = useMutation({
        mutationFn: (updatedProfile: FormData) => ProfileService.updateProfile(updatedProfile),
        onSuccess: () => {
            toast.dismiss();
            toast.success(t("profile_updated"));
            queryClient.invalidateQueries({ queryKey: ["user"] });
            setIsEditing(false);
            setSelectedFile(null);
        },
        onError: (error) => {
            toast.error(error.message.toString());
        },
    });

    const onSubmit = async (profile: ProfileFormData) => {
        try {
            setLoading(true);
            const formData = new FormData();
            formData.append("payload", JSON.stringify(profile));
            if (selectedFile) {
                formData.append("file", selectedFile);
            }
            await updateProfileMutation(formData);
        } catch (error) {
            console.error("Profile update failed", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        if (originalProfile) {
            reset(originalProfile);
        }
        setSelectedFile(null);
        setProfilePicture(data?.data?.profile_picture || null);
        setIsEditing(false);
    };

    if (isLoading) return <div>Loading...</div>;
    if (isError) return <div>Error fetching profile data.</div>;

    return (
        <div className="wl-modal-setting-info-wrapper gap-3">
            <div className="wl-page-header">
                <div className="wl-header-content">
                    <nav aria-label="breadcrumb" className="wl-breadcrumb">
                        <ol className="breadcrumb mb-0">
                            <li className="breadcrumb-item active">{t("my_profile")}</li>
                        </ol>
                    </nav>
                </div>
                <div className="wl-header-actions">
                    {isEditing ? (
                        <>
                            <button type="button" className="wl-btn-primary-text" onClick={handleCancel}>
                                {t("cancel")}
                            </button>
                            <button type="submit" className="wl-btn-primary" onClick={handleSubmit(onSubmit)} disabled={loading}>
                                {loading ? (
                                    <>
                                        <span className="spinner-border bg-primary spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    </>
                                ) : (
                                    t("save")
                                )}
                            </button>
                        </>
                    ) : (
                        <button
                            type="button"
                            className="wl-btn-primary-outline wl-btn-action wl-icon-edit"
                            aria-label="Edit item"
                            onClick={() => setIsEditing(true)}
                        >
                            {t("edit")}
                        </button>
                    )}
                </div>
            </div>
            <form
                style={{ overflowY: "auto", overflowX: "hidden", padding: "5px 5px 25px 5px" }}
                onSubmit={handleSubmit(onSubmit)}
                className="w-100 d-flex flex-column gap-4"
            >
                <div className="d-flex flex-column gap-4 justify-content-center align-items-center">
                    <div className="wl-avatar-wrapper">
                        <figure>
                            {profilePicture ? (
                                <Image
                                    src={profilePicture || "https://weloop.vercel.app/assets/image/peep/peep-01.svg"}
                                    alt="Profile"
                                    className="wl-avatar-image"
                                    width={100}
                                    height={100}
                                    style={{zIndex: "1" }}
                                />
                            ) : (
                                <span className="wl-figure-placeholder"></span>
                            )}
                        </figure>
                    </div>
                    <div className="d-inline-flex justify-content-center align-items-center gap-2">
                        <button
                            type="button"
                            className="wl-btn-primary-outline position-relative wl-cursor-pointer"
                            style={{ visibility: isEditing ? "visible" : "hidden" }}
                            onClick={handleUploadClick}
                        >
                            {t("upload")}
                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: "none" }}
                                accept="image/*"
                                onChange={handleFileChange}
                            />
                        </button>
                    </div>
                </div>
                <div className="d-flex flex-column gap-3">
                    <div className="row">
                        <div className="col-12">
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">
                                    {t("full_name")} <span className="wl-input-required">*</span>
                                </span>
                                <input
                                    placeholder={t("enter")}
                                    type="text"
                                    {...register("full_name")}
                                    disabled={!isEditing}
                                    className={`form-control`}
                                />
                                {errors.full_name && (
                                    <span className="wl-input-error" style={{ color: 'red' }}>
                                        {translationValidation(errors.full_name.message || "")}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">
                                    {t("company_name")} <span className="wl-input-required">*</span>
                                </span>
                                <input
                                    placeholder={t("enter")}
                                    type="text"
                                    {...register("company_name")}
                                    disabled={!isEditing}
                                    className={`form-control`}
                                />
                                {errors.company_name && (
                                    <span className="wl-input-error" style={{ color: 'red' }}>
                                        {translationValidation(errors.company_name.message || "")}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-6">
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">{t("email")} <span className="wl-input-required">*</span></span>
                                <input
                                    placeholder={t("enter")}
                                    type="email"
                                    {...register("user_email")}
                                    disabled={!isEditing}
                                    className={`form-control`}
                                />
                                {errors.user_email && (
                                    <span className="wl-input-error" style={{ color: 'red' }}>
                                        {translationValidation(errors.user_email.message || "")}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">{t("mobile_number")} <span className="wl-input-required">*</span></span>
                                <Controller
                                    name="mobile_number"
                                    control={control}
                                    render={({ field }) => (
                                        <NumericFormat
                                            {...field}
                                            placeholder="000-000-0000"
                                            allowNegative={false}
                                            allowLeadingZeros={true}
                                            disabled={!isEditing}
                                            className={`form-control ${errors.mobile_number ? 'is-invalid' : ''}`}
                                        />
                                    )}
                                />
                                {errors.mobile_number && (
                                    <span className="wl-input-error" style={{ color: 'red' }}>
                                        {translationValidation(errors.mobile_number.message || "")}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <div className="wl-input-container">
                                <span className="wl-input-title wl-text-primary">
                                    {t("user_id")} <span className="wl-input-required">*</span>
                                </span>
                                <input
                                    placeholder={t("enter")}
                                    type="text"
                                    {...register("user_id")}
                                    disabled
                                    className={`form-control`}
                                />
                                {errors.user_id && (
                                    <span className="wl-input-error" style={{ color: 'red' }}>
                                        {translationValidation(errors.user_id.message || "")}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <span className="wl-button-md">{t("password")}</span><br/>
                        <span className="wl-body-sm wl-gray-label">{t("change_password_to_login_account")}</span>
                    </div>
                    <button type="button" className="wl-btn-primary-outline" onClick={() => setShowModal(true)}>
                        {t("change_password")}
                    </button>
                    <ChangPasswordModal
                        show={showModal}
                        onHide={() => setShowModal(false)}
                    />
                </div>
            </form>
        </div>
    );
};

export default ProfileContainer;
