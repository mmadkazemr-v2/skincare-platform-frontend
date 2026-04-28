"use client";

import React, {useState, useRef} from "react";
import {AnalysisResultCard, Card} from "@/shared/ui/card";
import {TextArea} from "@/shared/ui/typography/TextArea";
import {Button} from "@/shared/ui/button/Button";
import {ScanIcon, PlusIcon} from "@/shared/ui/icons";
import {Spinner} from "@/shared/ui/feedback/spinner";
import {
    AlertModal,
    ImageAnalysisModal,
    TreatmentSessionModal,
} from "@/shared/ui/feedback/modal";
import {OptionSheet} from "@/shared/ui/feedback/sheet";
import {useRouter} from "next/navigation";

export default function VisitWorkflowPage() {
    const router = useRouter();

    // -----------------------------------------------
    // STATE
    // -----------------------------------------------
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<any>(null);

    const [skinType, setSkinType] = useState("combination");
    const [showSkinTypeSheet, setShowSkinTypeSheet] = useState(false);

    const [showAnalysisModal, setShowAnalysisModal] = useState(false);
    const [showSessionModal, setShowSessionModal] = useState(false);
    const [showAlertModal, setShowAlertModal] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const skinTypeLabel: Record<string, string> = {
        oily: "چرب",
        dry: "خشک",
        combination: "مختلط",
        sensitive: "حساس",
    };

    // -----------------------------------------------
    // HANDLERS
    // -----------------------------------------------
    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setSelectedImage(reader.result as string);
            setResult(null);
        };
        reader.readAsDataURL(file);
    };

    const handleAnalyze = () => {
        if (!selectedImage) return setShowAlertModal(true);

        setIsAnalyzing(true);

        // --- SIMULATED ANALYSIS ---
        setTimeout(() => {
            setResult({
                disease: "آکنه التهابی",
                confidence: 92,
                severity: "moderate",
                description: "التهاب متوسط پوست با جوش‌های قرمز و چرکی",
                recommendations: [
                    "استفاده از کرم حاوی بنزوئیل پراکساید",
                    "شستشوی صورت با شوینده ملایم",
                    "عدم لمس صورت",
                    "مراجعه به متخصص پوست",
                ],
            });
            setIsAnalyzing(false);
        }, 2000);
    };

    const handleReset = () => {
        setSelectedImage(null);
        setResult(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    // -----------------------------------------------
    // RENDER
    // -----------------------------------------------
    return (
        <div className="space-y-6 py-6">

            {/* ------------------ Skin Type Selector Sheet ------------------ */}
            <OptionSheet
                open={showSkinTypeSheet}
                onClose={() => setShowSkinTypeSheet(false)}
                title="انتخاب نوع پوست"
                options={[
                    {value: "oily", label: "چرب"},
                    {value: "dry", label: "خشک"},
                    {value: "combination", label: "مختلط"},
                    {value: "sensitive", label: "حساس"},
                ]}
                selectedValue={skinType}
                onSelect={setSkinType}
                cancelLabel="انصراف"
            />

            {/* ------------------ Analysis Modal ------------------ */}
            {result && selectedImage && (
                <ImageAnalysisModal
                    open={showAnalysisModal}
                    onClose={() => setShowAnalysisModal(false)}
                    image={selectedImage}
                    acneLevel={result.severity === "mild" ? "Low" : result.severity === "moderate" ? "Medium" : "High"}
                    pigmentation="Low"
                    redness={result.severity === "severe" ? "High" : "Medium"}
                    recommendation={result.recommendations?.[0]}
                />
            )}

            {/* ------------------ Treatment Session Modal ------------------ */}
            <TreatmentSessionModal
                open={showSessionModal}
                onClose={() => setShowSessionModal(false)}
                onSave={() => router.push("/history")}
            />

            {/* ------------------ Alert Modal ------------------ */}
            <AlertModal
                open={showAlertModal}
                onClose={() => setShowAlertModal(false)}
                title="هشدار"
                description="برای ادامه، لطفاً تصویر را آپلود کنید."
                acknowledgeLabel="باشه"
            />

            {/* ------------------ HEADER CARD ------------------ */}
            <Card className="border-none bg-gradient-to-r from-primary-600 to-primary-400 text-white">
                <div className="space-y-2 p-6">
                    <TextArea variant="title" className="text-white">
                        ویزیت درمانی هوشمند
                    </TextArea>

                    <TextArea variant="body" className="text-primary-50/90">
                        کل مراحل ویزیت از تحلیل اولیه تا ثبت درمان و شروع جلسات در این صفحه انجام می‌شود.
                    </TextArea>

                    <div className="pt-2">
                        <Button variant="secondary" size="sm" onClick={() => setShowSkinTypeSheet(true)}>
                            نوع پوست: {skinTypeLabel[skinType]}
                        </Button>
                    </div>
                </div>
            </Card>

            {/* ------------------ WORKFLOW DESCRIPTION ------------------ */}
            <Card padding="md" className="space-y-3 border-secondary-200 bg-secondary-50/60">
                <TextArea variant="subtitle">فرایند کامل ویزیت</TextArea>

                <ol className="space-y-2 text-body2 text-neutral-700">
                    <li>1) بروزرسانی پرونده مادام‌العمر بیمار</li>
                    <li>2) ثبت نوع و ویژگی‌های پوست با شدت</li>
                    <li>3) تحلیل کمکی + انتخاب/تایید بیماری</li>
                    <li>4) ساخت Treatment Plan و محاسبه هزینه</li>
                    <li>5) ثبت تصاویر و پایش پیشرفت جلسات</li>
                </ol>
            </Card>

            {/* ------------------ IMAGE UPLOAD ------------------ */}
            <Card>
                <div className="p-6 space-y-4">
                    {!selectedImage ? (
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="cursor-pointer rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50/70 p-12 text-center hover:border-primary-400 hover:bg-primary-50/40 transition"
                        >
                            <div className="flex flex-col items-center gap-3">
                                <div className="rounded-full bg-primary-50 p-4">
                                    <PlusIcon className="w-8 h-8 text-primary-600"/>
                                </div>

                                <TextArea variant="body">آپلود تصویر ویزیت</TextArea>
                                <TextArea variant="caption" className="text-neutral-500">
                                    JPG, PNG یا HEIC (حداکثر 10MB)
                                </TextArea>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="relative rounded-lg overflow-hidden">
                                <img src={selectedImage} className="w-full h-64 object-cover"/>
                            </div>

                            {!result && !isAnalyzing && (
                                <div className="flex gap-2">
                                    <Button fullWidth onClick={handleAnalyze}>
                                        <ScanIcon className="w-5 h-5 ml-2"/>
                                        شروع تحلیل
                                    </Button>

                                    <Button variant="secondary" onClick={handleReset}>
                                        حذف
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageSelect}
                        className="hidden"
                    />
                </div>
            </Card>

            {/* ------------------ ANALYZING STATE ------------------ */}
            {isAnalyzing && (
                <Card>
                    <div className="p-8 flex flex-col items-center gap-4">
                        <Spinner size="lg"/>
                        <TextArea variant="body" className="text-neutral-600">
                            در حال تحلیل داده‌های ویزیت...
                        </TextArea>
                    </div>
                </Card>
            )}

            {/* ------------------ RESULT ------------------ */}
            {result && (
                <div className="space-y-4">
                    <AnalysisResultCard
                        title={result.disease}
                        date="ویزیت امروز"
                        progress={result.confidence}
                        image={selectedImage || undefined}
                        severity={
                            result.severity === "mild"
                                ? "success"
                                : result.severity === "moderate"
                                    ? "warning"
                                    : "danger"
                        }
                        issues={[result.description]}
                        onViewDetails={() => setShowAnalysisModal(true)}
                    />

                    <Card>
                        <div className="p-6 space-y-3">
                            <TextArea variant="subtitle">پیشنهاد درمان و مراقبت</TextArea>

                            <ul className="space-y-2">
                                {result.recommendations.map((rec: string, index: number) => (
                                    <li key={index} className="flex gap-2">
                                        <span className="text-primary-600 mt-1">•</span>
                                        <TextArea variant="body">{rec}</TextArea>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Card>

                    <div className="flex gap-2">
                        <Button fullWidth onClick={() => router.push("/history")}>
                            ثبت در پرونده
                        </Button>
                        <Button variant="secondary" onClick={() => setShowSessionModal(true)}>
                            شروع جلسه درمان
                        </Button>
                        <Button variant="secondary" onClick={handleReset}>
                            ویزیت جدید
                        </Button>
                    </div>
                </div>
            )}

            {/* ------------------ DISCLAIMER ------------------ */}
            <Card className="bg-warning-50 border-warning-200">
                <div className="p-4 space-y-2">
                    <TextArea variant="subtitle" className="text-warning-800">
                        ⚠️ توجه
                    </TextArea>
                    <TextArea variant="caption" className="text-warning-700">
                        تشخیص هوش مصنوعی فقط یک ابزار کمکی است و جایگزین مشاوره متخصص پوست نیست.
                    </TextArea>
                </div>
            </Card>
        </div>
    );
}
