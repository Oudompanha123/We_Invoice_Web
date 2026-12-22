"use client";
import React, {useEffect, useReducer, useState} from "react";
import {useRouter, useSearchParams} from "next/navigation";
import {signIn, SignInResponse} from "next-auth/react";
import toast from "react-hot-toast";
import {useLoginStore} from "@/lib/store/store";
import {useTranslations} from "next-intl";

type LoginFormState = {
    userId: string;
    password: string;
    loginError?: string;
    userIdError: boolean;
    passwordError?: boolean;
    submitting: boolean;
}

type LoginFormAction = Partial<LoginFormState>;

function LoginForm() {
    const t = useTranslations("Login")

    const { userId } = useLoginStore();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [showPassword, setShowPassword] = useState(false);
    const [rememberId, setRememberId] = useState(false);
    const [loading, setLoading] = useState<boolean>(false);

    const [loginRequest, dispatch] = useReducer((state: LoginFormState, action: LoginFormAction) => {
        return { ...state, ...action }
    }, {
        userId: userId || '' ,
        password: '',
        loginError: '',
        userIdError: false,
        passwordError: false,
        submitting: false
    });

    // Load remembered userId on mount
    useEffect(() => {
        const savedUserId = localStorage.getItem("rememberedUserId");
        if (savedUserId) {
            dispatch({ userId: savedUserId });
            setRememberId(true);
        }
    }, []);

    // Save or remove remembered userId when checkbox state changes
    useEffect(() => {
        if (rememberId) {
            localStorage.setItem("rememberedUserId", loginRequest.userId);
        } else {
            localStorage.removeItem("rememberedUserId");
        }
    }, [rememberId, loginRequest.userId]);

    function handleCheckboxChange() {
        setRememberId((prev) => !prev);
    }

    //handle error
    function checkError(result: SignInResponse | undefined) {
        if (result?.error == "User not found with id: {0}") {
            dispatch({ loginError: result?.error })
            dispatch({ userIdError: true, passwordError: false })
            return;
        }
        else if (result?.error == "Password is incorrect") {
            dispatch({ loginError: result.error! })
            dispatch({ userIdError: false, passwordError: true })
            return;
        }
        else {
            dispatch({ loginError: result?.error || 'Login failed' })
            return;
        }
    }
    async function handleClick(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true);
        if (loginRequest.submitting) return;
        dispatch({ submitting: true })
        const toastId = toast.loading('Logging...')
        try {
            const url = new URL(searchParams.get('callbackUrl') || '/', location.href)
            url.searchParams.delete('start_date')
            url.searchParams.delete('end_date')

            const result = await signIn("credentials", {
                user_id: loginRequest.userId,
                password: loginRequest.password,
                callbackUrl: url.toString(),
                redirect: false,
            })

            checkError(result);
            if (result?.ok) {
                if (rememberId) {
                    localStorage.setItem("rememberedUserId", loginRequest.userId);
                } else {
                    localStorage.removeItem("rememberedUserId");
                }
                router.push(result?.url || '/');
            } else {
                toast.error(result?.error || "Login failed");
            }
        } catch (e) {
            console.log('error', e)
        }
        finally {
            setLoading(false);
            toast.dismiss(toastId)
            dispatch({ submitting: false })
        }
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        dispatch({ loginError: '' })
        dispatch({ [e.target.name]: e.target.value })
        dispatch({ [e.target.name + "Error"]: false })
    }

    return (
        <div className="container-fluid g-0">
            <div className="vw-100 vh-100 d-flex justify-content-center align-items-center">
                <div className="d-flex flex-column wl-width-370">
                    <div className="d-flex flex-column gap-4">
                        <div className="d-flex flex-column gap-3">
                            <label className="wl-headline-sm text-center">{t("we_invoice")}</label>
                            <span className="wl-body-lg opacity-50 text-center">
                                {t("description_to_introduce")}
                            </span>
                        </div>

                        <form
                            onSubmit={handleClick} method="post"
                            className="d-flex flex-column wl-gap-40"
                        >
                            <div className="d-flex flex-column gap-3">
                                <div className="wl-position-relative">
                                        <span
                                            // className="wl-user-icon"
                                              style={{
                                                  position: "absolute",
                                                  left: "10px",
                                                  top: "50%",
                                                  transform: "translateY(-50%)",
                                                  cursor: "pointer"
                                              }}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                                 viewBox="0 0 24 24" fill="none">
                                              <path
                                                  d="M6.69336 20.2749H17.3066C17.7637 20.2749 18.122 20.1733 18.3815 19.9702C18.6411 19.7671 18.7708 19.4821 18.7708 19.1154C18.7708 18.6019 18.6128 18.0631 18.2969 17.4989C17.9865 16.929 17.5352 16.3986 16.9427 15.9077C16.3503 15.4112 15.6365 15.0078 14.8014 14.6974C13.972 14.3871 13.0382 14.2319 12 14.2319C10.9618 14.2319 10.0252 14.3871 9.1901 14.6974C8.35503 15.0078 7.64128 15.4112 7.04883 15.9077C6.46202 16.3986 6.01063 16.929 5.69466 17.4989C5.37869 18.0631 5.2207 18.6019 5.2207 19.1154C5.2207 19.4821 5.35048 19.7671 5.61003 19.9702C5.86957 20.1733 6.23069 20.2749 6.69336 20.2749ZM12 12.8185C12.5868 12.8185 13.1257 12.6605 13.6165 12.3446C14.1074 12.0286 14.4996 11.6026 14.793 11.0666C15.092 10.5249 15.2415 9.91835 15.2415 9.24691C15.2415 8.59239 15.092 8.00277 14.793 7.47803C14.4996 6.95329 14.1074 6.53857 13.6165 6.23389C13.1257 5.9292 12.5868 5.77686 12 5.77686C11.4188 5.77686 10.88 5.93202 10.3835 6.24235C9.89258 6.55268 9.49761 6.97304 9.19857 7.50342C8.90517 8.02816 8.76128 8.61496 8.76693 9.26383C8.76693 9.92399 8.91363 10.5249 9.20703 11.0666C9.50043 11.6026 9.89258 12.0286 10.3835 12.3446C10.8743 12.6605 11.4132 12.8185 12 12.8185Z"
                                                  fill="#737373"
                                              />
                                            </svg>
                                        </span>
                                    <input
                                        type="text"
                                        name="userId"
                                        className="wl-input-lg wl-icon-inp w-100"
                                        value={loginRequest.userId}
                                        onChange={handleChange}
                                        placeholder={t("user_id")}
                                        required
                                        maxLength={150}
                                    />
                                </div>
                                <div className="wl-position-relative" style={{position: "relative"}}>
                                        <span
                                            // className="wl-lock-icon"
                                              style={{
                                                  position: "absolute",
                                                  left: "10px",
                                                  top: "50%",
                                                  transform: "translateY(-50%)",
                                                  cursor: "pointer"
                                              }}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                                 viewBox="0 0 24 24" fill="none">
                                              <path
                                                  d="M7.96285 20.867C6.64254 20.867 5.96545 20.173 5.96545 18.7427V12.6235C5.96545 11.354 6.50712 10.6685 7.56506 10.533V8.55257C7.56506 5.47184 9.61324 3.81299 12 3.81299C14.3782 3.81299 16.4349 5.47184 16.4349 8.55257V10.533C17.4843 10.6685 18.026 11.3625 18.026 12.6235V18.7427C18.026 20.173 17.3489 20.867 16.0286 20.867H7.96285ZM9.33394 8.42562V10.5161H14.6744V8.42562C14.6744 6.55518 13.4557 5.5057 12 5.5057C10.5358 5.5057 9.33394 6.55518 9.33394 8.42562Z"
                                                  fill="#737373"
                                              />
                                            </svg>
                                        </span>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="wl-input-lg wl-icon-inp w-100"
                                        name="password"
                                        value={loginRequest.password}
                                        onChange={handleChange}
                                        placeholder={t("password")}
                                        required
                                        maxLength={50}
                                    />

                                    {/* Eye Icon for Show/Hide Password */}
                                    <span
                                        // className="wl-eye-icon"
                                        style={{
                                            position: "absolute",
                                            right: "10px",
                                            top: "50%",
                                            transform: "translateY(-50%)",
                                            cursor: "pointer"
                                        }}
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                            {showPassword ? (
                                                // Eye-off (Hide Password) Icon - Blue
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M18.3728 19.3049L4.7168 5.66496C4.4751 5.42326 4.4751 5.00431 4.7168 4.76262C4.97461 4.5048 5.3855 4.51286 5.63525 4.76262L19.2751 18.3945C19.5249 18.6442 19.541 19.0309 19.2751 19.3049C19.0173 19.5707 18.6226 19.5546 18.3728 19.3049ZM12 5.27824C18.5259 5.27824 22.957 10.5473 22.957 12.1828C22.957 13.1012 21.5391 15.1879 19.1382 16.8153L16.0928 13.778C16.3022 13.2946 16.4231 12.7467 16.4231 12.1828C16.4231 9.74162 14.4412 7.75969 12 7.75969C11.436 7.75969 10.8882 7.88054 10.3967 8.09001L8.22144 5.90666C9.37354 5.51994 10.6465 5.27824 12 5.27824ZM12 19.0793C5.55469 19.0793 1.04297 13.8102 1.04297 12.1828C1.04297 11.2321 2.56567 9.06486 5.09546 7.41325L8.00391 10.3136C7.72998 10.8857 7.5769 11.5141 7.5769 12.1828C7.5769 14.6239 9.55884 16.6059 12 16.6059C12.6687 16.6059 13.3052 16.4528 13.8691 16.1708L16.0767 18.3703C14.844 18.8053 13.4744 19.0793 12 19.0793ZM14.6506 12.3359L11.8469 9.53215C13.4663 9.38713 14.7795 10.8615 14.6506 12.3359ZM12 14.8495C10.5256 14.8495 9.33325 13.6571 9.33325 12.1828C9.33325 12.0136 9.35742 11.8525 9.38965 11.6913L12.4915 14.7931C12.3303 14.8254 12.1692 14.8495 12 14.8495Z"
                                                        fill="#0F1FEA"
                                                    />
                                                </svg>
                                            ) : (
                                                // Eye (Show Password) Icon - Blue
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M12 19.7752C13.0889 19.7752 14.113 19.6455 15.0722 19.3859C16.0314 19.1264 16.9145 18.785 17.7213 18.3618C18.5338 17.933 19.2589 17.4619 19.8964 16.9484C20.534 16.4349 21.0757 15.9187 21.5214 15.3996C21.9672 14.8805 22.3086 14.4009 22.5455 13.9608C22.7825 13.5207 22.901 13.1652 22.901 12.8944C22.901 12.6235 22.7825 12.2709 22.5455 11.8364C22.3086 11.3963 21.9672 10.9167 21.5214 10.3976C21.0757 9.87853 20.5312 9.36225 19.888 8.8488C19.2504 8.33534 18.5254 7.86702 17.7129 7.44385C16.906 7.01503 16.023 6.67084 15.0638 6.4113C14.1102 6.15175 13.0889 6.02197 12 6.02197C10.9279 6.02197 9.91229 6.15175 8.95308 6.4113C7.99953 6.67084 7.1165 7.01503 6.304 7.44385C5.49714 7.86702 4.77209 8.33534 4.12887 8.8488C3.49128 9.36225 2.94397 9.87853 2.48694 10.3976C2.03555 10.9167 1.68854 11.3963 1.44592 11.8364C1.20894 12.2709 1.09045 12.6235 1.09045 12.8944C1.09045 13.1652 1.20894 13.5207 1.44592 13.9608C1.68854 14.4009 2.03555 14.8805 2.48694 15.3996C2.94397 15.9187 3.49128 16.4349 4.12887 16.9484C4.77209 17.4619 5.49714 17.933 6.304 18.3618C7.1165 18.785 7.99953 19.1264 8.95308 19.3859C9.91229 19.6455 10.9279 19.7752 12 19.7752ZM12 17.2362C11.1931 17.2362 10.4596 17.0387 9.79944 16.6437C9.14492 16.2488 8.62019 15.724 8.22522 15.0695C7.8359 14.4093 7.63841 13.6871 7.63277 12.9028C7.63277 12.0903 7.82743 11.3568 8.21676 10.7023C8.61172 10.0478 9.13928 9.5287 9.79944 9.14502C10.4596 8.7557 11.1931 8.56104 12 8.56104C12.8012 8.56104 13.5319 8.7557 14.192 9.14502C14.8578 9.5287 15.3854 10.0506 15.7747 10.7108C16.1697 11.3653 16.3671 12.096 16.3671 12.9028C16.3671 13.4896 16.2543 14.0454 16.0286 14.5701C15.8029 15.0892 15.4898 15.5519 15.0892 15.9582C14.6885 16.3588 14.223 16.6719 13.6927 16.8976C13.1679 17.1233 12.6037 17.2362 12 17.2362ZM12 14.5448C12.4513 14.5448 12.8379 14.384 13.1595 14.0623C13.4867 13.7351 13.6504 13.3486 13.6504 12.9028C13.6504 12.4514 13.4867 12.0649 13.1595 11.7433C12.8379 11.4217 12.4513 11.2609 12 11.2609C11.5486 11.2609 11.1592 11.4217 10.832 11.7433C10.5104 12.0649 10.3496 12.4514 10.3496 12.9028C10.3496 13.3486 10.5104 13.7351 10.832 14.0623C11.1592 14.384 11.5486 14.5448 12 14.5448Z"
                                                        fill="#0F1FEA"
                                                    />
                                                </svg>
                                            )}
                                        </span>
                                </div>
                                <div className="d-flex align-items-center gap-1">
                                    <input
                                        type="checkbox"
                                        id="rememberId"
                                        checked={rememberId}
                                        onChange={handleCheckboxChange}
                                    />
                                    <label className="wl-button-lg" htmlFor="rememberId">
                                        {t("remember_id")}
                                    </label>
                                </div>
                            </div>
                            <button className="wl-btn-primary wl-btn-lg" type="submit">
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                                    </>
                                ) : t("submit")}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginForm;
