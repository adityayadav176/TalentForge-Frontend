
import React, { useState } from 'react';
import { NavLink } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../Hooks/hook';
import AuthLoader from './AuthLoader';
function Signup() {
    const [IsPasswordVisible, setIsPasswordVisible] = useState(false);
    const [Password, setPassword] = useState("");
    const [Email, setEmail] = useState("");
    const [Name, setName] = useState("");
    const [Username, setUsername] = useState("");
    const [Error, setError] = useState("");

    const {signup, loading} = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!Email.trim() || !Name.trim() || !Username.trim() || !Password) {
            setError("Please fill in all fields");
            return;
        }

        if (strength !== "Strong") {
            setError("Please create a strong password");
            return;
        }

        try {
            await signup({email:Email, username: Username, password: Password, name: Name})
        } catch (error) {
            console.log(error);
        }

        setError("");

        setPassword("");
        setEmail("");
        setUsername("");
        setName("");
    };

    function passwordValidate(password) {
        if (!password) return "";

        const validations = {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
        };

        if (
            validations.length &&
            validations.uppercase &&
            validations.lowercase &&
            validations.number &&
            validations.special
        ) return "Strong";

        if (
            validations.length &&
            validations.uppercase &&
            validations.lowercase &&
            validations.number
        ) return "Medium";

        if (validations.length && validations.lowercase) return "Normal";

        return "Weak";
    }

    const strength = passwordValidate(Password);

    const strengthColors = {
        Weak: ["bg-red-500"],
        Normal: ["bg-yellow-500", "bg-yellow-500"],
        Medium: ["bg-orange-500", "bg-orange-500", "bg-orange-500"],
        Strong: ["bg-green-500", "bg-green-500", "bg-green-500", "bg-green-500"]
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
                        Signup
                    </h1>

                    <span className="text-xs sm:text-sm text-gray-300">
                        Welcome! Create a new account with us
                    </span>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm">
                        Email
                    </label>

                    <input
                        type="email"
                        value={Email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        autoComplete="email"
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

                {/* Name */}
                <div className="flex flex-col gap-2 mt-4">
                    <label className="text-sm">
                        Name
                    </label>

                    <input
                        type="text"
                        value={Name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        autoComplete="name"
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

                {/* Username */}
                <div className="flex flex-col gap-2 mt-4">
                    <label className="text-sm">
                        Username
                    </label>

                    <input
                        type="text"
                        value={Username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Choose a username"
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
                <div className="flex flex-col gap-2 mt-4">
                    <label className="text-sm">
                        Password
                    </label>

                    <div className="relative">
                        <input
                            type={IsPasswordVisible ? "text" : "password"}
                            value={Password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError("");
                            }}
                            placeholder="Create a password"
                            autoComplete="new-password"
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

                {/* Password Strength */}
                <div className="flex gap-2 mt-3">
                    {[0, 1, 2, 3].map((item) => (
                        <div
                            key={item}
                            className={`
                                h-1.5 flex-1 rounded-full
                                transition-colors duration-300
                                ${strengthColors[strength]?.[item] || "bg-white/10"}
                            `}
                        />
                    ))}
                </div>

                {Password && (
                    <p className="text-xs text-gray-300 mt-2">
                        Password strength:{" "}
                        <span className={
                            strength === "Strong" ? "text-green-400" :
                            strength === "Medium" ? "text-orange-400" :
                            strength === "Normal" ? "text-yellow-400" :
                            "text-red-400"
                        }>
                            {strength}
                        </span>
                    </p>
                )}

                {/* Error */}
                {Error && (
                    <p className="text-red-400 text-xs mt-3">
                        {Error}
                    </p>
                )}

                {/* Signup Button */}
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
                    Signup
                </button>

                {/* Login Link */}
                <div className="
                    text-xs sm:text-sm
                    mt-7
                    flex flex-wrap
                    items-center justify-center
                    gap-1
                ">
                    <span className="text-gray-300">
                        Already Have an Account?
                    </span>

                    <NavLink
                        to="/login"
                        className="text-pink-500 hover:text-pink-400 font-medium"
                    >
                        Login
                    </NavLink>
                </div>

            </form>
        </main>
        {loading && (
  <AuthLoader message="Creating your account..." />
)}
        </>
    );
}

export default Signup;
