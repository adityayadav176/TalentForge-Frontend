
import { Navigate } from "react-router";
import { useAuth } from "../Hooks/hook";
import AuthLoader from "../components/auth/AuthLoader";

const Protected = ({ children }) => {
    const { loading, user } = useAuth();

    // Wait until authentication check completes
    if (loading) {
        return <AuthLoader message="Checking Access Token" />;
    }

    // Redirect unauthenticated users
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Allow authenticated users
    return children;
};

export default Protected;
