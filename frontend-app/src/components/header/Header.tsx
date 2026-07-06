import { NavLink, useNavigate } from "react-router-dom";
import "./style.scss";
import { Search } from "../search/Search";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/hooks";
import { selectIsAuth } from "@/features/user/model/selectors";
import { logoutThunk } from "@/features/user/model/userThunks";

export const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const isAuth = useAppSelector(selectIsAuth);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        setIsOpen(false);

        await dispatch(logoutThunk());

        navigate("/login", { replace: true });
    };

    return (
        <div className="Header">
            <div className="Header-wrapper">
                <div className="Header-logo">
                    <NavLink className="Header-logo-link" to="/books">
                        My Books
                    </NavLink>
                </div>
                <Search />
                <nav className={!isOpen ? "Header-nav" : "Header-nav Header-nav-active"}>
                    <NavLink
                        onClick={() => {
                            setIsOpen(false);
                        }}
                        className={({ isActive }) => (isActive ? "Header-nav-item active" : "Header-nav-item")}
                        to="/books"
                    >
                        Книги
                    </NavLink>
                    <NavLink
                        onClick={() => {
                            setIsOpen(false);
                        }}
                        className={({ isActive }) => (isActive ? "Header-nav-item active" : "Header-nav-item")}
                        to="/authors"
                    >
                        Авторы
                    </NavLink>
                    {isAuth ? (
                        <>
                            <NavLink
                                onClick={() => {
                                    setIsOpen(false);
                                }}
                                className={({ isActive }) => (isActive ? "Header-nav-item active" : "Header-nav-item")}
                                to="/profile"
                            >
                                Профиль
                            </NavLink>
                            <button onClick={handleLogout} className="Header-nav-btn">
                                Выход
                            </button>
                        </>
                    ) : (
                        <NavLink
                            onClick={() => {
                                setIsOpen(false);
                            }}
                            className={({ isActive }) => (isActive ? "Header-nav-item active" : "Header-nav-item")}
                            to="/login"
                        >
                            Вход
                        </NavLink>
                    )}
                </nav>
                <div className="Header-burgerBtn" onClick={() => setIsOpen(!isOpen)}>
                    <span />
                </div>
            </div>
        </div>
    );
};
