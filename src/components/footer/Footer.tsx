import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                    <div className="flex items-center gap-4">
                        <img
                            src="/logo_doan.png"
                            className="h-12 w-auto object-contain"
                            alt="Logo Đoàn Thanh Niên"
                        />
                        <img
                            src="/Logo_IUH.png"
                            className="h-10 w-auto object-contain"
                            alt="Logo Đại học Công nghiệp TP.HCM"
                        />
                        <div className="border-l border-slate-800 pl-4">
                            <p className="text-sm font-semibold text-slate-200">
                                Đoàn Trường Đại học Công nghiệp TP.HCM
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Hệ thống điểm danh và điều phối Đại hội trực tuyến
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                        <Link to="/" className="hover:text-white transition-colors">
                            Trang chủ
                        </Link>
                        <Link to="/scan" className="hover:text-white transition-colors">
                            Quét mã QR
                        </Link>
                        <Link to="/display" className="hover:text-white transition-colors">
                            Màn hình chào mừng
                        </Link>
                        <Link to="/seat-display" className="hover:text-white transition-colors">
                            Sơ đồ ghế
                        </Link>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <span>© 2025 Đoàn Thanh Niên IUH. All rights reserved.</span>
                    <span className="font-mono-code text-slate-600">IUH Check-in System</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
