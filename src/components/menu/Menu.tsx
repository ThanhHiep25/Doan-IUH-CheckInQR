import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { QrCode, LogIn, LogOut, Menu as MenuIcon, X, Loader2 } from "lucide-react";

interface LoginPopupProps {
    isOpen: boolean;
    onClose: () => void;
    onLoginSuccess: () => void;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const LoginPopup = ({ isOpen, onClose, onLoginSuccess }: LoginPopupProps) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            const response = await axios.post(`${API_BASE_URL}/auth/login`, {
                username,
                password,
            });

            if (response.data.token) {
                localStorage.setItem("userToken", response.data.token);
                localStorage.setItem("isLoggedIn", "true");
                onLoginSuccess();
            } else {
                setError("Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.");
            }
        } catch {
            setError("Tên đăng nhập hoặc mật khẩu không chính xác.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 8 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative bg-white text-slate-900 p-7 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-200"
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Đóng hộp thoại"
                            className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="flex flex-col items-center text-center mb-6">
                            <img
                                src="/logo_dang.png"
                                alt="Logo Đảng"
                                className="w-16 h-16 object-contain mb-3"
                            />
                            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                                Đăng nhập Ban Tổ Chức
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                Truy cập quyền quản trị và điều phối check-in
                            </p>
                        </div>

                        {error && (
                            <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                                    Tên đăng nhập
                                </label>
                                <input
                                    type="text"
                                    placeholder="Nhập tài khoản"
                                    required
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none transition-all text-sm"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                                    Mật khẩu
                                </label>
                                <input
                                    type="password"
                                    placeholder="Nhập mật khẩu"
                                    required
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none transition-all text-sm"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                                >
                                    {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                                    Đăng nhập
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const menuItems = [
    { label: "Trang chủ", path: "/" },
    { label: "Màn hình chào mừng", path: "/display" },
    { label: "Sơ đồ ghế", path: "/seat-display" },
];

const Menu: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const token = localStorage.getItem("userToken");
        const loggedInFlag = localStorage.getItem("isLoggedIn");
        setIsLoggedIn(!!token && loggedInFlag === "true");
    }, []);

    const handleNavigation = (path: string) => {
        navigate(path);
        setIsMenuOpen(false);
    };

    const handleLoginSuccess = () => {
        setIsLoginPopupOpen(false);
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        localStorage.removeItem("userToken");
        localStorage.removeItem("isLoggedIn");
        setIsLoggedIn(false);
        setIsMenuOpen(false);
        navigate("/");
    };

    const handleLoginClick = () => {
        setIsLoginPopupOpen(true);
        setIsMenuOpen(false);
    };

    return (
        <>
            <header className="sticky top-0 z-50 h-16 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80">
                <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
                    {/* Brand */}
                    <button
                        type="button"
                        onClick={() => handleNavigation("/")}
                        className="flex items-center gap-3 text-left cursor-pointer group"
                    >
                        <img
                            src="/Logo_IUH.png"
                            alt="Logo IUH"
                            className="h-8 w-auto object-contain"
                        />
                        <span className="h-5 w-px bg-slate-700 hidden sm:inline-block" />
                        <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-slate-300 group-hover:text-white transition-colors">
                            Hệ thống Check-in Đại hội
                        </span>
                    </button>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-1.5">
                        {menuItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <button
                                    key={item.path}
                                    type="button"
                                    onClick={() => handleNavigation(item.path)}
                                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                                        isActive
                                            ? "bg-slate-800 text-white"
                                            : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                                    }`}
                                >
                                    {item.label}
                                </button>
                            );
                        })}

                        <div className="h-5 w-px bg-slate-800 mx-1.5" />

                        <button
                            type="button"
                            onClick={() => handleNavigation("/scan")}
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                                location.pathname === "/scan"
                                    ? "bg-blue-500 text-white"
                                    : "bg-blue-600 hover:bg-blue-500 text-white"
                            }`}
                        >
                            <QrCode className="w-4 h-4" />
                            Quét mã QR
                        </button>

                        {isLoggedIn ? (
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 transition-colors cursor-pointer"
                            >
                                <LogOut className="w-4 h-4" />
                                Đăng xuất
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={handleLoginClick}
                                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors cursor-pointer"
                            >
                                <LogIn className="w-4 h-4" />
                                Đăng nhập
                            </button>
                        )}
                    </nav>

                    {/* Mobile Hamburger */}
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                        aria-label="Mở menu điều hướng"
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Drawer */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18 }}
                            className="md:hidden border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl px-4 py-4 space-y-2"
                        >
                            {menuItems.map((item) => {
                                const isActive = location.pathname === item.path;
                                return (
                                    <button
                                        key={item.path}
                                        type="button"
                                        onClick={() => handleNavigation(item.path)}
                                        className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                                            isActive
                                                ? "bg-slate-800 text-white"
                                                : "text-slate-300 hover:bg-slate-900 hover:text-white"
                                        }`}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}

                            <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
                                <button
                                    type="button"
                                    onClick={() => handleNavigation("/scan")}
                                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
                                >
                                    <QrCode className="w-4 h-4" />
                                    Quét mã QR
                                </button>

                                {isLoggedIn ? (
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-sm font-medium"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        Đăng xuất
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleLoginClick}
                                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 text-sm font-medium"
                                    >
                                        <LogIn className="w-4 h-4" />
                                        Đăng nhập
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            <LoginPopup
                isOpen={isLoginPopupOpen}
                onClose={() => setIsLoginPopupOpen(false)}
                onLoginSuccess={handleLoginSuccess}
            />
        </>
    );
};

export default Menu;
