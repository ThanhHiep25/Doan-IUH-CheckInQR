import React, { useState, useEffect, useMemo } from "react";
import { Users, CheckCircle2 } from "lucide-react";
import type { User } from "../../interface/user_its";
import { getCheckedInStats } from "../../type/checkIn";
import { socket } from "../../socket/socket";

const SeatDisplayPage: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);
    const [checkedInSeats, setCheckedInSeats] = useState<string[]>([]);

    const fetchStats = async () => {
        try {
            const data = await getCheckedInStats();
            if (data.checkedInParticipants) {
                const seats = data.checkedInParticipants
                    .filter((p: User) => p.seatNumber)
                    .map((p: User) => p.seatNumber);
                setCheckedInSeats(seats);
            }
        } catch (error) {
            console.error("Lỗi khi lấy dữ liệu thống kê:", error);
        }
    };

    useEffect(() => {
        fetchStats();

        const handleWelcome = (participant: User) => {
            setUser(participant);
            if (participant.seatNumber) {
                setCheckedInSeats((prevSeats) => [
                    ...new Set([...prevSeats, participant.seatNumber]),
                ]);
            }
            setTimeout(() => {
                setUser(null);
            }, 10000);
        };

        const handleStatsUpdate = () => {
            fetchStats();
        };

        socket.on("welcome", handleWelcome);
        socket.on("stats-update", handleStatsUpdate);

        return () => {
            socket.off("welcome", handleWelcome);
            socket.off("stats-update", handleStatsUpdate);
        };
    }, []);

    const getSeatStyle = (seatNumber: string): string => {
        const trimmed = seatNumber.trim();
        if (!trimmed) {
            return "invisible pointer-events-none";
        }
        if (user && user.seatNumber === trimmed) {
            return "bg-emerald-600 text-white scale-110 shadow-md ring-2 ring-emerald-400 animate-pulse z-10";
        }
        if (checkedInSeats.includes(trimmed)) {
            return "bg-blue-700 text-white border border-blue-800 shadow-xs";
        }
        return "bg-white text-slate-700 border border-stone-300 hover:border-blue-400";
    };

    const createSeats = (start: number, end: number, reverse = false): string[] => {
        const seatsArray: string[] = [];
        const min = Math.min(start, end);
        const max = Math.max(start, end);
        for (let i = min; i <= max; i++) {
            seatsArray.push(i.toString());
        }
        return reverse ? seatsArray.reverse() : seatsArray;
    };

    const seats = useMemo(
        () => ({
            lanhDaoKhachMoi: {
                left: [
                    "223", "239", "240", "222", "218", "233",
                    "181", "182", "183", "184", "185", "186",
                    "192", "191", "190", "189", "188", "187",
                    "193", "194", "195", "196", "197", "198",
                    "204", "203", "202", "201", "200", "199",
                    "205", "206", "207", "208", "209", "236",
                ],
                backrow: [
                    "216", "215", "214", "213", "212", "210",
                    "221", "224", "225", "226", "227", "228",
                    "238", "237", "234", "232", "230", "229",
                    "242", "243", "244", "245", "246", "247",
                    " ", " ", " ", " ", "249", "248",
                ],
            },
            lanhDaoKhachMoi2: {
                left: createSeats(121, 126).concat(
                    createSeats(132, 127, true),
                    createSeats(133, 138),
                    createSeats(144, 139, true),
                    createSeats(145, 150)
                ),
                backrow: createSeats(156, 151, true).concat(
                    createSeats(157, 162),
                    createSeats(168, 163, true),
                    createSeats(169, 174),
                    createSeats(180, 175, true)
                ),
            },
            lanhDaoKhachMoi3: {
                left: createSeats(66, 61, true).concat(
                    createSeats(72, 67),
                    createSeats(78, 73, true),
                    createSeats(79, 84),
                    createSeats(85, 90, true)
                ),
                backrow: createSeats(91, 96).concat(
                    createSeats(102, 97, true),
                    createSeats(103, 108),
                    createSeats(114, 109, true),
                    createSeats(115, 120)
                ),
            },
            btttcdbBCH: {
                left: createSeats(6, 1, true).concat(
                    createSeats(7, 12),
                    createSeats(18, 13, true),
                    createSeats(19, 24),
                    createSeats(30, 25, true)
                ),
                backrow: createSeats(31, 36).concat(
                    createSeats(42, 37, true),
                    createSeats(43, 48),
                    createSeats(54, 49, true),
                    createSeats(55, 60)
                ),
            },
            thuky: {
                left: ["217", "219", "211", "231", "235", "", "220", "241"],
            },
        }),
        []
    );

    const renderSeatBlock = (
        blockId: string,
        title: string,
        seatNumbers: string[],
        showStageBadge = false
    ) => (
        <div className="flex flex-col items-center">
            <div className="h-6 flex items-center justify-center mb-1.5">
                {title && (
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-red-800 text-center">
                        {title}
                    </h3>
                )}
            </div>
            {showStageBadge && (
                <div className="w-full h-2 mb-2 rounded-full bg-amber-400 border border-amber-500/40" />
            )}
            <div className="grid grid-cols-6 gap-1.5 p-2.5 bg-white/85 border border-amber-900/15 rounded-xl shadow-sm backdrop-blur-sm">
                {seatNumbers.map((seatNumber, idx) => (
                    <div
                        key={`${blockId}-${idx}-${seatNumber}`}
                        className={`font-mono-code flex items-center justify-center rounded-lg font-bold text-xs transition-all duration-200 w-9 h-9 ${getSeatStyle(
                            seatNumber
                        )}`}
                    >
                        {seatNumber.trim()}
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="relative flex-1 flex flex-col justify-center min-h-screen bg-[#FCF6DC] text-slate-900 px-4 py-8 overflow-hidden">
            <img
                src="/bg.jpg"
                alt=""
                className="w-full h-full object-cover absolute inset-0 pointer-events-none"
            />
            <div className="absolute inset-0 bg-amber-50/15 pointer-events-none" />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto space-y-6">
                {/* Header & Live Stats */}
                <div className="bg-white/92 border border-red-800/15 rounded-2xl p-4 sm:p-5 backdrop-blur-md shadow-md">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                            <img
                                src="/logo_dang.png"
                                alt="Logo"
                                className="w-11 h-11 object-contain shrink-0"
                            />
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red-700">
                                    Sơ đồ vị trí Hội trường
                                </p>
                                <h1 className="text-base sm:text-xl font-extrabold text-red-900 leading-snug">
                                    ĐẠI HỘI ĐẠI BIỂU ĐẢNG BỘ PHƯỜNG THÔNG TÂY HỘI LẦN THỨ I (2025 – 2030)
                                </h1>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-800 text-white font-medium">
                                <Users className="w-4 h-4" />
                                <span>Đã check-in:</span>
                                <span className="font-mono-code font-bold">
                                    {checkedInSeats.length}
                                </span>
                            </div>

                            <div className="flex items-center gap-3 px-3 py-1.5 rounded-lg bg-stone-100 border border-stone-200 text-slate-700 font-medium">
                                <span className="inline-flex items-center gap-1.5">
                                    <span className="w-3 h-3 rounded bg-white border border-stone-400" />
                                    Chưa đến
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-blue-800">
                                    <span className="w-3 h-3 rounded bg-blue-700" />
                                    Đã check-in
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-emerald-700">
                                    <span className="w-3 h-3 rounded bg-emerald-600" />
                                    Vừa vào
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Live Check-in Notification */}
                    {user && (
                        <div className="mt-4 pt-3 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 text-sm">
                            <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold">
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Đại biểu vừa check-in:</span>
                                <span className="text-slate-900 font-bold">{user.name}</span>
                                {user.organization && (
                                    <span className="text-slate-600 font-normal">
                                        ({user.organization})
                                    </span>
                                )}
                            </div>
                            <span className="px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono-code text-xs font-bold">
                                Ghế {user.seatNumber}
                            </span>
                        </div>
                    )}
                </div>

                {/* Seat Map Grid */}
                <div className="overflow-x-auto pb-2">
                    <div className="min-w-[1060px] flex flex-col items-center space-y-6">
                        <div className="grid grid-cols-4 gap-5 w-full">
                            <div className="space-y-4">
                                {renderSeatBlock("b1-top", "ĐẠI BIỂU", seats.lanhDaoKhachMoi.left, true)}
                                {renderSeatBlock("b1-bot", "", seats.lanhDaoKhachMoi.backrow)}
                            </div>
                            <div className="space-y-4">
                                {renderSeatBlock("b2-top", "LÃNH ĐẠO - KHÁCH MỜI", seats.lanhDaoKhachMoi2.left, true)}
                                {renderSeatBlock("b2-bot", "", seats.lanhDaoKhachMoi2.backrow)}
                            </div>
                            <div className="space-y-4">
                                {renderSeatBlock("b3-top", "LÃNH ĐẠO - KHÁCH MỜI", seats.lanhDaoKhachMoi3.left, true)}
                                {renderSeatBlock("b3-bot", "", seats.lanhDaoKhachMoi3.backrow)}
                            </div>
                            <div className="space-y-4">
                                {renderSeatBlock(
                                    "b4-top",
                                    "BAN THẨM TRA TƯ CÁCH - BCH",
                                    seats.btttcdbBCH.left,
                                    true
                                )}
                                {renderSeatBlock("b4-bot", "", seats.btttcdbBCH.backrow)}
                            </div>
                        </div>

                        {/* Presidium & Secretariat */}
                        <div className="flex flex-col items-center pt-2">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-red-800 mb-2">
                                Ghế chờ Đoàn Chủ tịch - Đoàn Thư ký
                            </h3>
                            <div className="grid grid-cols-8 gap-1.5 p-2.5 bg-amber-100/90 border border-amber-400 rounded-xl shadow-sm">
                                {seats.thuky.left.map((seatNumber, idx) => (
                                    <div
                                        key={`thuky-${idx}-${seatNumber}`}
                                        className={`font-mono-code flex items-center justify-center rounded-lg font-bold text-xs transition-all duration-200 w-9 h-9 ${getSeatStyle(
                                            seatNumber
                                        )}`}
                                    >
                                        {seatNumber.trim()}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SeatDisplayPage;
