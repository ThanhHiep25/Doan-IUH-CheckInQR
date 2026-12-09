import React, { useState, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation, Link } from "react-router-dom";
import { PanelTopClose, PanelTopOpen, ArrowLeft } from "lucide-react";
import LadingPage from "../pages/ladingPage/LadingPage";
import Menu from "../components/menu/Menu";
import MyQRCodePage from "../pages/thanks/ThankYouPage";
import QRCodeScanner from "../pages/thanks/QRScannerLink.tsx";
import UserDisplayPage from "../pages/thanks/UserDisplayPage.tsx";
import SeatDisplayPage from "../pages/thanks/SeatDisplay.tsx";
import Footer from "../components/footer/Footer.tsx";

const KIOSK_ROUTES = ["/display", "/seat-display"];

const NotFoundPage: React.FC = () => (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center">
        <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-blue-400 mb-3">
            Lỗi 404
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
            Không tìm thấy trang yêu cầu
        </h1>
        <p className="text-slate-400 max-w-md mb-8 text-sm sm:text-base">
            Đường dẫn bạn truy cập không tồn tại hoặc đã được thay đổi.
        </p>
        <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
        >
            <ArrowLeft className="w-4 h-4" />
            Về trang chủ
        </Link>
    </div>
);

const AppLayout: React.FC = () => {
    const location = useLocation();
    const isKioskRoute = KIOSK_ROUTES.some((route) => location.pathname.startsWith(route));
    const [showChrome, setShowChrome] = useState(!isKioskRoute);

    useEffect(() => {
        setShowChrome(!isKioskRoute);
    }, [isKioskRoute]);

    return (
        <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
            {/* Nút bật/tắt thanh điều hướng cho chế độ trình chiếu LED */}
            <button
                onClick={() => setShowChrome((prev) => !prev)}
                title={showChrome ? "Ẩn thanh điều hướng (Chế độ trình chiếu)" : "Hiện thanh điều hướng"}
                aria-label={showChrome ? "Ẩn thanh điều hướng" : "Hiện thanh điều hướng"}
                className={`fixed right-4 z-[60] p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                    showChrome ? "top-20" : "top-4"
                } bg-slate-900/75 hover:bg-slate-800 border-slate-700/80 text-slate-300 hover:text-white backdrop-blur-md shadow-lg opacity-60 hover:opacity-100`}
            >
                {showChrome ? <PanelTopClose className="w-4 h-4" /> : <PanelTopOpen className="w-4 h-4" />}
            </button>

            {showChrome && <Menu />}

            <main className="flex-1 flex flex-col">
                <Routes>
                    <Route path="/" element={<LadingPage />} />
                    <Route path="/my-qrcode/:id" element={<MyQRCodePage />} />
                    <Route path="/scan" element={<QRCodeScanner />} />
                    <Route path="/display" element={<UserDisplayPage />} />
                    <Route path="/seat-display" element={<SeatDisplayPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>

            {showChrome && <Footer />}
        </div>
    );
};

const RoutesBr: React.FC = () => {
    return (
        <BrowserRouter>
            <AppLayout />
        </BrowserRouter>
    );
};

export default RoutesBr;
