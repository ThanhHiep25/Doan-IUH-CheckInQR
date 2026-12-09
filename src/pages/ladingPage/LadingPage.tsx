import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, QrCode, LayoutGrid, ArrowRight } from "lucide-react";

import logodoan from "../../assets/logo_doan.png";
import UpcomingEvents from "../../components/upcoming/UpcomingIUH";
import doan002 from "../../assets/daihoixi-02.jpg";
import slideImage1 from "../../assets/daihoixi-01.jpg";
import slideImage2 from "../../assets/daihoixi-03.jpg";
import slideImage3 from "../../assets/daihoixi-12.jpg";

const LadingPage: React.FC = () => {
    const slideImages = [slideImage1, slideImage2, slideImage3, doan002];
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    const nextSlide = () => {
        setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slideImages.length);
    };

    const prevSlide = () => {
        setCurrentSlideIndex((prevIndex) => (prevIndex - 1 + slideImages.length) % slideImages.length);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slideImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [slideImages.length]);

    return (
        <div className="flex flex-col">
            {/* Hero Section - Bản sắc Đoàn Thanh niên IUH */}
            <section className="bg-[#0B2247] border-b border-blue-900/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="lg:col-span-6 space-y-6"
                    >
                        <div className="flex items-center gap-3.5">
                            <img src={logodoan} alt="Logo Đoàn" className="w-11 h-12 object-contain" />
                            <div className="border-l border-blue-400/30 pl-3.5">
                                <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                                    Đoàn Thanh Niên Cộng Sản Hồ Chí Minh
                                </p>
                                <p className="text-sm font-medium text-blue-100">
                                    Trường Đại học Công nghiệp TP. Hồ Chí Minh
                                </p>
                            </div>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.18]">
                            Hệ thống Check-in &amp; Điều phối Đại hội Đại biểu
                        </h1>

                        <p className="text-blue-100/85 text-base sm:text-lg leading-relaxed max-w-xl">
                            Điểm danh đại biểu bằng mã QR, hiển thị chào mừng trực tiếp trên màn hình hội trường và theo dõi sơ đồ chỗ ngồi theo thời gian thực.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <Link
                                to="/scan"
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-blue-50 text-[#0B2247] text-sm font-bold transition-colors shadow-sm"
                            >
                                <QrCode className="w-4 h-4" />
                                Mở trạm quét QR
                            </Link>
                            <Link
                                to="/seat-display"
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-900/50 hover:bg-blue-800/70 text-white border border-blue-400/30 text-sm font-semibold transition-colors"
                            >
                                <LayoutGrid className="w-4 h-4" />
                                Sơ đồ ghế hội trường
                            </Link>
                        </div>
                    </motion.div>

                    {/* Slideshow */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.08 }}
                        className="lg:col-span-6"
                    >
                        <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl">
                            {slideImages.map((image, index) => (
                                <img
                                    key={index}
                                    src={image}
                                    alt={`Khoảnh khắc Đại hội ${index + 1}`}
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                                        index === currentSlideIndex ? "opacity-100" : "opacity-0"
                                    }`}
                                />
                            ))}

                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                            <button
                                type="button"
                                onClick={prevSlide}
                                aria-label="Ảnh trước"
                                className="absolute top-1/2 left-3 -translate-y-1/2 p-2 rounded-full bg-black/45 hover:bg-black/75 text-white transition-colors cursor-pointer"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                type="button"
                                onClick={nextSlide}
                                aria-label="Ảnh tiếp theo"
                                className="absolute top-1/2 right-3 -translate-y-1/2 p-2 rounded-full bg-black/45 hover:bg-black/75 text-white transition-colors cursor-pointer"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>

                            <div className="absolute bottom-3.5 inset-x-0 flex items-center justify-center gap-1.5">
                                {slideImages.map((_, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => setCurrentSlideIndex(index)}
                                        aria-label={`Chuyển đến ảnh ${index + 1}`}
                                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                            index === currentSlideIndex
                                                ? "w-6 bg-white"
                                                : "w-1.5 bg-white/45 hover:bg-white/75"
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-20 bg-white text-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-12 items-center gap-10 lg:gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.45 }}
                        className="md:col-span-6 order-last md:order-first space-y-5"
                    >
                        <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">
                            Giới thiệu sự kiện
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                            Chào mừng đến với Ngày hội Đoàn IUH
                        </h2>
                        <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                            Ngày hội Đoàn là sự kiện lớn nhất trong năm, nơi sinh viên được tham gia vào các hoạt động văn hóa, thể thao và tình nguyện sôi nổi. Đây là cơ hội để các bạn thể hiện tài năng, kết nối bạn bè và cùng nhau tạo nên những kỷ niệm đáng nhớ.
                        </p>
                        <div className="pt-2">
                            <Link
                                to="/display"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2247] hover:bg-blue-800 text-white text-sm font-semibold transition-colors"
                            >
                                Mở màn hình chào mừng
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.45, delay: 0.08 }}
                        className="md:col-span-6"
                    >
                        <div className="rounded-2xl overflow-hidden border border-stone-200 shadow-md">
                            <img
                                src={doan002}
                                alt="Ngày hội Đoàn IUH"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Upcoming Events */}
            <UpcomingEvents />

            {/* Mission Statement */}
            <section className="py-20 bg-[#0B2247] text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
                    <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                        Sứ mệnh &amp; Giá trị
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                        Về Đoàn trường Đại học Công nghiệp TP.HCM
                    </h2>
                    <p className="text-blue-100/85 leading-relaxed text-base sm:text-lg">
                        Với vai trò là cầu nối giữa nhà trường và sinh viên, Đoàn trường IUH luôn nỗ lực tạo ra môi trường học tập và rèn luyện năng động, toàn diện. Chúng tôi tổ chức các hoạt động nhằm bồi dưỡng lý tưởng, kỹ năng sống và tinh thần cống hiến cho thanh niên, giúp các bạn phát triển bản thân và đóng góp giá trị tốt đẹp cho cộng đồng.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default LadingPage;
