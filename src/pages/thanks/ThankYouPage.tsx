import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import { ArrowLeft, MapPin, Building2, Mail, AlertCircle } from "lucide-react";
import users from "../../data/users.json";
import type { User } from "../../interface/user_its";

const MyQRCodePage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        if (id) {
            const foundUser = users.find((u) => u.id === id);
            setUser(foundUser || null);
        }
    }, [id]);

    if (!user) {
        return (
            <div className="flex-1 flex items-center justify-center bg-stone-100 px-4 py-12">
                <div className="w-full max-w-md rounded-2xl bg-white border border-stone-200 p-8 text-center shadow-lg">
                    <AlertCircle className="w-10 h-10 text-red-600 mx-auto mb-3" />
                    <h2 className="text-xl font-bold text-slate-900 mb-2">Không tìm thấy đại biểu</h2>
                    <p className="text-sm text-slate-600 mb-6">
                        Mã định danh không tồn tại hoặc đường dẫn không hợp lệ. Vui lòng kiểm tra lại.
                    </p>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2247] hover:bg-blue-800 text-white text-sm font-medium transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Quay về trang chủ
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex items-center justify-center bg-stone-100 px-4 py-10 sm:py-16">
            <div className="w-full max-w-md rounded-3xl bg-white border border-stone-200 shadow-xl overflow-hidden text-slate-900">
                {/* Pass Header */}
                <div className="bg-[#0B2247] text-white px-6 py-5 flex items-center justify-between">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                            Thẻ Đại Biểu Điện Tử
                        </p>
                        <p className="font-mono-code text-sm font-bold text-white mt-0.5">
                            ID: {user.id}
                        </p>
                    </div>
                    {user.seatNumber && (
                        <div className="text-right">
                            <p className="text-[11px] uppercase tracking-wider text-blue-200">Số ghế</p>
                            <p className="font-mono-code text-lg font-bold text-amber-300 flex items-center justify-end gap-1">
                                <MapPin className="w-4 h-4" />
                                {user.seatNumber}
                            </p>
                        </div>
                    )}
                </div>

                {/* Pass Body */}
                <div className="p-6 sm:p-8 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                        {user.name}
                    </h1>

                    <div className="mt-3 space-y-1.5 text-sm text-slate-600">
                        {user.organization && (
                            <p className="inline-flex items-center justify-center gap-1.5 text-slate-700 font-medium">
                                <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                                <span>{user.organization}</span>
                            </p>
                        )}
                        {user.email && (
                            <p className="flex items-center justify-center gap-1.5">
                                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                                <span>{user.email}</span>
                            </p>
                        )}
                    </div>

                    {/* QR Container */}
                    <div className="mt-7 mb-6 inline-flex p-4 bg-white rounded-2xl border-2 border-stone-200 shadow-sm">
                        <QRCodeCanvas
                            level="H"
                            includeMargin={false}
                            value={user.id}
                            size={224}
                        />
                    </div>

                    <p className="text-sm font-semibold text-slate-800">
                        Xuất trình mã QR này tại bàn check-in
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                        Vui lòng giữ độ sáng màn hình ổn định để quét nhanh hơn
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MyQRCodePage;
