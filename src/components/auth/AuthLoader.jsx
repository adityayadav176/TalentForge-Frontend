import { LoaderCircle } from "lucide-react";

function AuthLoader({ message = "Authenticating your account..." }) {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center
      bg-black/70 backdrop-blur-sm">

      {/* Logo */}
      <div className="w-16 h-16 rounded-2xl bg-red-900
        flex items-center justify-center mb-5 shadow-lg shadow-red-950/40">
        <span className="text-white text-3xl font-bold">T</span>
      </div>

      {/* Brand */}
      <h2 className="text-white text-2xl font-bold tracking-wide">
        TalentForce
      </h2>

      {/* Spinner */}
      <LoaderCircle className="w-8 h-8 text-red-600 animate-spin mt-7" />

      {/* Message */}
      <p className="text-gray-400 text-sm mt-4">
        {message}
      </p>

    </div>
  );
}

export default AuthLoader;