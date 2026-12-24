import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../Hooks/hook';
import AuthLoader from './AuthLoader';

function Login() {
    const [Password, setPassword] = useState("");
    const [Username, setUsername] = useState("");
    const [Error, setError] = useState("");
    const [IsPasswordVisible, setIsPasswordVisible] = useState(false);

    const {login, loading} = useAuth();
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!Username.trim() || !Password) {
            setError("Please enter username and password");
            return;
        }

        try {
            await login({username: Username, password: Password});
            console.log("Login Successfully");
        } catch (error) {
            console.log(error);
        }

        navigate("/");

        setError("");

        setPassword("");
        setUsername("");
    };

    return (
        <>
        <main className="
            min-h-screen w-full
            px-4 py-6 sm:px-6
            flex items-center justify-center
            bg-black
            bg-[url('/authImage.png')]
            bg-cover bg-center
        ">

            <form
                onSubmit={handleSubmit}
                className="
                    w-full max-w-md
                    p-5 sm:p-8 md:p-10
                    bg-black/40
                    backdrop-blur-2xl
                    border border-white/15
                    rounded-2xl
                    shadow-2xl
                    text-white
                "
            >

                {/* Header */}
                <div className="mb-6">
                    <h1 className="font-bold text-2xl">
                        Login
                    </h1>

                    <span className="text-xs sm:text-sm text-gray-300">
                        Welcome back! Please Login To Your Account
                    </span>
                </div>

                {/* Username */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm">
                        Username
                    </label>

                    <input
                        type="text"
                        value={Username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your username"
                        autoComplete="username"
                        className="
                            w-full h-11 sm:h-12
                            px-3 sm:px-4
                            text-sm text-white
                            bg-white/5
                            border border-white/20
                            rounded-xl
                            outline-none
                            transition-all duration-300
                            focus:border-pink-500
                            focus:ring-2 focus:ring-pink-500/20
                        "
                    />
                </div>

                {/* Password */}
                <div className="flex flex-col gap-2 mt-5">
                    <label className="text-sm">
                        Password
                    </label>

                    <div className="relative">
                        <input
                            type={IsPasswordVisible ? "text" : "password"}
                            value={Password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            className="
                                w-full h-11 sm:h-12
                                px-3 sm:px-4 pr-12
                                text-sm text-white
                                bg-white/5
                                border border-white/20
                                rounded-xl
                                outline-none
                                transition-all duration-300
                                focus:border-pink-500
                                focus:ring-2 focus:ring-pink-500/20
                            "
                        />

                        <button
                            type="button"
                            onClick={() => setIsPasswordVisible(!IsPasswordVisible)}
                            className="
                                absolute right-4 top-1/2
                                -translate-y-1/2
                                text-gray-400
                                hover:text-pink-500
                                transition-colors
                                cursor-pointer
                            "
                            aria-label={IsPasswordVisible ? "Hide password" : "Show password"}
                        >
                            {IsPasswordVisible
                                ? <EyeOff size={20} />
                                : <Eye size={20} />
                            }
                        </button>
                    </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="
                    flex items-center justify-between
                    gap-2 mt-4
                ">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            className="accent-pink-500 size-4"
                        />

                        <span className="text-xs sm:text-sm">
                            Remember Me
                        </span>
                    </label>

                    <NavLink
                        to="/forgot-password"
                        className="text-xs sm:text-sm text-gray-300 hover:text-pink-500 transition-colors"
                    >
                        Forgot Password?
                    </NavLink>
                </div>

                {/* Error */}
                {Error && (
                    <p className="text-red-400 text-xs mt-3">
                        {Error}
                    </p>
                )}

                {/* Login Button */}
                <button
                    type="submit"
                    className="
                        mt-6 w-full py-3
                        rounded-xl
                        bg-gradient-to-r from-pink-600 to-red-500
                        hover:from-pink-500 hover:to-red-500
                        active:scale-[0.98]
                        transition-all duration-300
                        cursor-pointer
                        font-semibold
                        text-sm sm:text-base
                    "
                >
                    Login
                </button>

                {/* Signup Link */}
                <div className="
                    text-xs sm:text-sm
                    mt-7
                    flex flex-wrap
                    items-center justify-center
                    gap-1
                ">
                    <span className="text-gray-300">
                        Don't Have an Account?
                    </span>

                    <NavLink
                        to="/signup"
                        className="text-pink-500 hover:text-pink-400 font-medium"
                    >
                        Signup
                    </NavLink>
                </div>
                
            </form>
            
        </main>
        {loading && <AuthLoader/>}
        </>
    );
}

export default Login;
