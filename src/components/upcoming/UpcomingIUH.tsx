import React from "react";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";

const upcomingEvents = [
    {
        id: 1,
        title: "Giải bóng đá sinh viên IUH 2024",
        description: "Giải đấu bóng đá thường niên dành cho sinh viên IUH, kết nối tinh thần thể thao và đoàn kết giữa các khoa.",
        date: "15/10/2024",
        tag: "Thể thao",
    },
    {
        id: 2,
        title: "Hội trại truyền thống 26/03",
        description: "Đêm lửa trại, giao lưu văn nghệ và các trò chơi dân gian ý nghĩa chào mừng ngày thành lập Đoàn.",
        date: "26/03/2025",
        tag: "Truyền thống",
    },
    {
        id: 3,
        title: "Tình nguyện Mùa hè xanh 2025",
        description: "Chung tay xây dựng cộng đồng, lan tỏa tinh thần xung kích và hỗ trợ các hoàn cảnh khó khăn.",
        date: "01/07/2025",
        tag: "Tình nguyện",
    },
];

const UpcomingEvents: React.FC = () => {
    return (
        <section className="py-20 bg-stone-50 text-slate-900 border-t border-stone-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                    <div>
                        <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                            Lịch trình hoạt động
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-2">
                            Sự kiện nổi bật
                        </h2>
                    </div>
                    <p className="text-slate-600 text-sm sm:text-base max-w-md">
                        Chuỗi chương trình trọng điểm của Đoàn Thanh Niên và sinh viên Đại học Công nghiệp TP.HCM.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {upcomingEvents.map((event, index) => (
                        <motion.article
                            key={event.id}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.35, delay: index * 0.06 }}
                            className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-7 flex flex-col justify-between"
                        >
                            <div>
                                <span className="inline-block px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-100 mb-4">
                                    {event.tag}
                                </span>
                                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2.5">
                                    {event.title}
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                    {event.description}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-stone-100 flex items-center gap-2 text-xs font-medium text-slate-500">
                                <CalendarDays className="w-4 h-4 text-blue-700" />
                                <span className="font-mono-code">{event.date}</span>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UpcomingEvents;
