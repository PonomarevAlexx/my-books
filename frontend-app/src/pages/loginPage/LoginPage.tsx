import LoginForm from "@/components/loginForm/LoginForm";
import { selectIsAuth } from "@/features/user/model/selectors";
import { useAppSelector } from "@/hooks/hooks";
import { Navigate } from "react-router-dom";

const LoginPage = () => {
    const isAuth = useAppSelector(selectIsAuth);

    if (isAuth) {
        return <Navigate to={"/profile"} replace />;
    }

    return <LoginForm />;
};

export default LoginPage;
