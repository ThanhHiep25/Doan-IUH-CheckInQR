import React, { useRef, useState, useEffect } from "react";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";
import {
    QrCode,
    CheckCircle2,
    XCircle,
    AlertTriangle,
    Camera,
    CameraOff,
    RotateCcw,
    MapPin,
} from "lucide-react";
import { checkIn } from "../../type/checkIn";
import type { User } from "../../interface/user_its";
import { socket } from "../../socket/socket";

const QRCodeScanner: React.FC = () => {
    const [isScanning, setIsScanning] = useState(false);
    const [scanResult, setScanResult] = useState<
        "success" | "invalid" | "error" | "already-checked-in" | null
    >(null);
    const [scannedId, setScannedId] = useState<string | null>(null);
    const [participantInfo, setParticipantInfo] = useState<User | null>(null);
    const html5QrCodeRef = useRef<Html5Qrcode | null>(null);
    const [scanKey, setScanKey] = useState(0);

    useEffect(() => {
        const handleWelcome = (data: User) => {
            setParticipantInfo(data);
            setScanResult("success");
        };

        const handleStatsUpdate = () => {
            // Reserved for real-time stats synchronization
        };

        socket.on("welcome", handleWelcome);
        socket.on("stats-update", handleStatsUpdate);

        return () => {
            socket.off("welcome", handleWelcome);
            socket.off("stats-update", handleStatsUpdate);
        };
    }, []);

    const stopScanner = async () => {
        if (html5QrCodeRef.current && html5QrCodeRef.current.isScanning) {
            try {
                await html5QrCodeRef.current.stop();
            } catch (err) {
                console.error("Lỗi khi dừng scanner:", err);
            } finally {
                html5QrCodeRef.current = null;
            }
        }
    };

    const startScanner = async () => {
        const config = {
            fps: 10,
            qrbox: { width: 240, height: 240 },
            formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
        };

        if (!html5QrCodeRef.current) {
            html5QrCodeRef.current = new Html5Qrcode("qr-reader", true);
        }

        try {
            await html5QrCodeRef.current.start(
                { facingMode: "environment" },
                config,
                async (qrCodeMessage) => {
                    await stopScanner();
                    setIsScanning(false);

                    const match = qrCodeMessage.match(/^P(\d{3})$/);

                    if (match && match[0]) {
                        const userId = match[0];
                        setScannedId(userId);
                        try {
                            await checkIn(userId);
                            setScanResult("success");
                        } catch (error) {
                            if (
                                error instanceof Error &&
                                error.message.includes("Already checked in")
                            ) {
                                setScanResult("already-checked-in");
                            } else {
                                setScanResult("error");
                            }
                        }
                    } else {
                        setScanResult("invalid");
                    }
                },
                (errorMessage) => {
                    if (!errorMessage.includes("NotFoundException")) {
                        console.error("Lỗi quét QR:", errorMessage);
                    }
                }
            );
        } catch (err) {
            console.error("Lỗi khi khởi động camera:", err);
            setIsScanning(false);
            await stopScanner();
        }
    };

    useEffect(() => {
        if (isScanning) {
            startScanner();
        } else {
            stopScanner();
        }
        return () => {
            stopScanner();
        };
    }, [isScanning, scanKey]);

    const handleStartScanning = () => {
        setScannedId(null);
        setScanResult(null);
        setParticipantInfo(null);
        setIsScanning(true);
        setScanKey((prevKey) => prevKey + 1);
    };

    const handleStopScanning = () => {
        setIsScanning(false);
    };

    const handleScanAgain = () => {
        handleStartScanning();
    };

    return (
        <div className="relative flex-1 flex items-center justify-center min-h-[calc(100vh-4rem)] bg-[#FCF6DC] px-4 py-10 overflow-hidden">
            <img
                src="/bg.jpg"
                alt=""
                className="w-full h-full object-cover absolute inset-0 pointer-events-none"
            />
            <div className="absolute inset-0 bg-amber-50/25 pointer-events-none" />

            <div className="relative z-10 w-full max-w-md">
                {/* Ready State */}
                {!isScanning && !scanResult && (
                    <div className="bg-white/95 backdrop-blur-md border border-stone-200 rounded-3xl p-8 text-center shadow-xl text-slate-900">
                        <QrCode className="w-12 h-12 text-[#0B2247] mx-auto mb-4" strokeWidth={1.6} />
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
                            Trạm Quét Mã Check-in
                        </h1>
                        <p className="text-sm text-slate-600 mb-7 leading-relaxed">
                            Mở camera để quét mã QR định danh của đại biểu và đồng bộ trạng thái lên màn hình hội trường.
                        </p>
                        <button
                            type="button"
                            onClick={handleStartScanning}
                            className="w-full inline-flex items-center justify-center gap-2 bg-[#0B2247] hover:bg-blue-800 text-white font-semibold py-3.5 px-6 rounded-xl transition-colors shadow-sm cursor-pointer"
                        >
                            <Camera className="w-5 h-5" />
                            Bắt đầu quét QR
                        </button>
                    </div>
                )}

                {/* Scanning State */}
                {isScanning && (
                    <div className="bg-white/95 backdrop-blur-md border border-stone-200 rounded-3xl p-6 sm:p-7 text-center shadow-xl text-slate-900">
                        <div className="flex items-center justify-between mb-4">
                            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
                                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                                Camera đang hoạt động
                            </span>
                            <span className="font-mono-code text-xs text-slate-500">QR MODE</span>
                        </div>

                        <div className="rounded-2xl overflow-hidden bg-slate-950 border border-stone-300 p-2 mb-6">
                            <div id="qr-reader" className="w-full" />
                        </div>

                        <button
                            type="button"
                            onClick={handleStopScanning}
                            className="w-full inline-flex items-center justify-center gap-2 bg-stone-100 hover:bg-red-600 text-slate-800 hover:text-white border border-stone-300 hover:border-red-600 font-semibold py-3 px-6 rounded-xl transition-colors cursor-pointer"
                        >
                            <CameraOff className="w-4 h-4" />
                            Tắt camera
                        </button>
                    </div>
                )}

                {/* Success State */}
                {scanResult === "success" && (
                    <div className="bg-white/95 backdrop-blur-md border-t-4 border-t-emerald-600 border border-stone-200 rounded-3xl p-7 text-center shadow-xl text-slate-900">
                        <div className="inline-flex items-center gap-2 text-emerald-700 font-bold text-lg mb-1">
                            <CheckCircle2 className="w-6 h-6" />
                            Check-in thành công
                        </div>
                        {scannedId && (
                            <p className="font-mono-code text-xs text-slate-500 mb-5">
                                Mã đại biểu: {scannedId}
                            </p>
                        )}

                        {participantInfo ? (
                            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 mb-6">
                                {participantInfo.avatar && (
                                    <img
                                        src={participantInfo.avatar}
                                        alt={participantInfo.name}
                                        className="w-24 h-28 rounded-xl mx-auto mb-4 border-2 border-emerald-600/40 object-cover"
                                    />
                                )}
                                <p className="text-lg font-bold text-slate-900">
                                    {participantInfo.name}
                                </p>
                                {participantInfo.organization && (
                                    <p className="text-sm text-slate-600 mt-1">
                                        {participantInfo.organization}
                                    </p>
                                )}
                                {participantInfo.seatNumber && (
                                    <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono-code text-sm font-bold">
                                        <MapPin className="w-4 h-4" />
                                        Ghế số {participantInfo.seatNumber}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <p className="text-sm text-slate-600 mb-6">
                                Đã ghi nhận check-in lên hệ thống.
                            </p>
                        )}

                        <button
                            type="button"
                            onClick={handleScanAgain}
                            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors cursor-pointer"
                        >
                            <RotateCcw className="w-4 h-4" />
                            Quét đại biểu tiếp theo
                        </button>
                    </div>
                )}

                {/* Invalid QR State */}
                {scanResult === "invalid" && (
                    <div className="bg-white/95 backdrop-blur-md border-t-4 border-t-amber-500 border border-stone-200 rounded-3xl p-8 text-center shadow-xl text-slate-900">
                        <AlertTriangle className="w-10 h-10 text-amber-600 mx-auto mb-3" />
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Mã QR không hợp lệ</h2>
                        <p className="text-sm text-slate-600 mb-6">
                            Mã vừa quét không đúng định dạng định danh đại biểu (Pxxx). Vui lòng thử lại.
                        </p>
                        <button
                            type="button"
                            onClick={handleScanAgain}
                            className="w-full inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors cursor-pointer"
                        >
                            <RotateCcw className="w-4 h-4" />
                            Quét lại
                        </button>
                    </div>
                )}

                {/* Error / Already Checked In State */}
                {(scanResult === "error" || scanResult === "already-checked-in") && (
                    <div className="bg-white/95 backdrop-blur-md border-t-4 border-t-red-600 border border-stone-200 rounded-3xl p-8 text-center shadow-xl text-slate-900">
                        <XCircle className="w-10 h-10 text-red-600 mx-auto mb-3" />
                        <h2 className="text-xl font-bold text-slate-900 mb-2">
                            {scanResult === "already-checked-in"
                                ? "Đại biểu đã check-in trước đó"
                                : "Không thể hoàn tất check-in"}
                        </h2>
                        <p className="text-sm text-slate-600 mb-6">
                            {scanResult === "already-checked-in"
                                ? "Hệ thống ghi nhận mã đại biểu này đã được điểm danh."
                                : "Đã xảy ra lỗi kết nối máy chủ. Vui lòng kiểm tra mạng và thử lại."}
                        </p>
                        <button
                            type="button"
                            onClick={handleScanAgain}
                            className="w-full inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors cursor-pointer"
                        >
                            <RotateCcw className="w-4 h-4" />
                            Quét lại
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default QRCodeScanner;
