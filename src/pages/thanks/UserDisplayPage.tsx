import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";
import type { User } from "../../interface/user_its";
import { socket } from "../../socket/socket";

const UserDisplayPage: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const handleWelcome = (participant: User) => {
            setUser(participant);
        };

        socket.on("welcome", handleWelcome);

        return () => {
            socket.off("welcome", handleWelcome);
        };
    }, []);

    return (
        <div className="relative flex-1 flex flex-col items-center justify-center min-h-screen bg-[#FCF6DC] text-slate-900 px-4 py-10 overflow-hidden">
            {/* Phông nền trống đồng đặc trưng của Đại hội */}
            <img
                src="/bg.jpg"
                alt=""
                className="w-full h-full object-cover absolute inset-0 pointer-events-none"
            />
            <div className="absolute inset-0 bg-amber-50/20 pointer-events-none" />

            <div className="relative z-10 w-full max-w-6xl mx-auto text-center">
                {/* Tiêu đề Đại hội */}
                <div className="mb-8 flex flex-col items-center">
                    <img
                        src="/logo_dang.png"
                        alt="Logo Đảng"
                        className="w-20 sm:w-24 h-auto object-contain mb-4 drop-shadow-sm"
                    />
                    <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-red-700 mb-1.5">
                        Nhiệt liệt chào mừng
                    </p>
                    <h1 className="text-lg sm:text-2xl lg:text-3xl font-extrabold uppercase tracking-tight text-red-800 leading-snug sm:whitespace-nowrap">
                        Đại hội Đại biểu Đảng bộ Phường Thông Tây Hội
                    </h1>
                    <p className="text-sm sm:text-lg font-bold uppercase tracking-wider text-red-700 mt-1">
                        Lần thứ I, Nhiệm kỳ 2025 – 2030
                    </p>
                </div>

                {/* Khung hiển thị Đại biểu hoặc Màn hình chờ */}
                <AnimatePresence mode="wait">
                    {user ? (
                        <motion.div
                            key={user.id}
                            initial={{ opacity: 0, y: 14, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.98 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="bg-white/92 backdrop-blur-md border-2 border-red-700/20 rounded-3xl p-8 sm:p-10 shadow-xl max-w-xl mx-auto"
                        >
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-700 mb-5">
                                Trân trọng chào mừng Đại biểu
                            </p>

                            {user.avatar && (
                                <div className="mb-5">
                                    <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="mx-auto w-36 h-44 sm:w-44 sm:h-52 rounded-2xl object-cover border-2 border-amber-500 shadow-md"
                                    />
                                </div>
                            )}

                            <h2 className="text-2xl sm:text-4xl font-extrabold text-red-800 tracking-tight">
                                {user.name}
                            </h2>

                            {user.organization && (
                                <p className="text-base sm:text-lg font-medium text-slate-700 mt-2">
                                    {user.organization}
                                </p>
                            )}

                            {user.seatNumber && (
                                <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 border border-red-200 text-red-800 font-mono-code text-base font-bold">
                                    <MapPin className="w-4 h-4 text-red-600" />
                                    Vị trí ghế: {user.seatNumber}
                                </div>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="standby"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="bg-white/85 backdrop-blur-md border border-amber-900/15 rounded-3xl p-8 sm:p-10 max-w-lg mx-auto shadow-lg"
                        >
                            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-700 mb-3">
                                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                                Hệ thống sẵn sàng
                            </div>
                            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                                Đón tiếp Đại biểu tham dự Đại hội
                            </h2>
                            <p className="text-sm text-slate-600">
                                Thông tin chào mừng sẽ tự động hiển thị khi đại biểu quét mã QR tại bàn điểm danh.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default UserDisplayPage;
