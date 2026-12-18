import { useContext, useState } from "react";
import "./login.css";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { authContext } from "./protectedLogin";

interface Users {
    username: string;
    password: string;
}

const Login = () => {

    const [users, setUsers] = useState<Users>({
        username: "",
        password: "",
    });

    const navigate = useNavigate();
    const auth = useContext(authContext);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState<Yup.ValidationError | null>(null);

    const [serverError, setServerError] = useState("");

    const schema = Yup.object({
        username: Yup.string()
            .required("نام کاربری الزامی است"),

        password: Yup.string()
            .required("رمز عبور الزامی است")
            .min(7, "رمز عبور باید حداقل ۷ کاراکتر باشد")
            .matches(/[a-z]/, "رمز عبور باید حداقل یک حرف کوچک داشته باشد")
            .matches(/[0-9]/, "رمز عبور باید حداقل یک عدد داشته باشد")
    });

    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();

        setError(null);
        setServerError("");

        try {

            await schema.validate(users, {
                abortEarly: false
            });

            setLoading(true);

            const res = await axios.post(
                "https://ihosseinn.ir/api/login/",
                users,
                {
                    withCredentials: true
                }
            );

            console.log("LOGIN SUCCESS:", res.data);

            auth?.setIsAuth(true);

            await new Promise(resolve => setTimeout(resolve, 700));

            navigate("/", {
                replace: true
            });

        } catch (e) {

            if (e instanceof Yup.ValidationError) {
                setError(e);
                return;
            }

            auth?.setIsAuth(false);

            if (axios.isAxiosError(e)) {

                console.log("STATUS:", e.response?.status);
                console.log("BACKEND ERROR:", e.response?.data);

                const data = e.response?.data;

                if (!e.response) {

                    setServerError("ارتباط با سرور برقرار نشد. اتصال اینترنت خود را بررسی کنید.");

                } else if (data?.original_error?.detail) {

                    setServerError(data.original_error.detail);

                } else if (data?.message) {

                    setServerError(data.message);

                } else if (data?.detail) {

                    setServerError(data.detail);

                } else {

                    setServerError("ورود ناموفق بود. لطفاً دوباره تلاش کنید.");

                }

                return;
            }

            console.log("UNKNOWN ERROR:", e);

            setServerError("خطای غیرمنتظره‌ای رخ داده است.");

        } finally {

            setLoading(false);

        }
    };

    const getError = (field: string) => {

        return error?.inner.find(
            item => item.path === field
        )?.message;

    };

    const updateUser = (field: keyof Users, value: string) => {

        setUsers(prev => ({
            ...prev,
            [field]: value
        }));

        setError(null);
        setServerError("");

    };

    return (

        <div className="login-container">

            <form
                className="login-form"
                onSubmit={handleSubmit}
            >

                <div className="login-header">

                    <h2>ورود به حساب کاربری</h2>

                    <p>
                        برای ادامه، اطلاعات حساب خود را وارد کنید.
                    </p>

                </div>

                <div className="login-field">

                    <label>نام کاربری</label>

                    <input
                        type="text"
                        name="username"
                        placeholder="نام کاربری خود را وارد کنید"
                        value={users.username}
                        disabled={loading}
                        onChange={(e) =>
                            updateUser("username", e.target.value)
                        }
                        className={getError("username") ? "input-error" : ""}
                    />

                    {getError("username") && (
                        <span className="field-error">
                            {getError("username")}
                        </span>
                    )}

                </div>

                <div className="login-field">

                    <label>رمز عبور</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="رمز عبور خود را وارد کنید"
                        value={users.password}
                        disabled={loading}
                        onChange={(e) =>
                            updateUser("password", e.target.value)
                        }
                        className={getError("password") ? "input-error" : ""}
                    />

                    {getError("password") && (
                        <span className="field-error">
                            {getError("password")}
                        </span>
                    )}

                </div>

                {serverError && (

                    <div className="server-error">
                        <span className="error-icon">!</span>

                        <p>{serverError}</p>
                    </div>

                )}

                <div className="login-sign-link">

                    <span>مدیر هستید؟</span>

                    <Link to="/sign">
                        حساب باز کنید و کارکنان را عضو کنید!
                    </Link>

                </div>

                <button
                    type="submit"
                    disabled={loading}
                >

                    {loading ? (
                        <>
                            <span className="button-spinner"></span>
                            در حال بررسی...
                        </>
                    ) : (
                        "ورود به حساب"
                    )}

                </button>

            </form>

        </div>

    );

};

export default Login;
