"use client";

import React from "react";
import {BottomNav} from "@/shared/ui/bottom-nav";
import {HomeIcon, ScanIcon, HistoryIcon, ProfileIcon} from "@/shared/ui/icons";
import {TextArea} from "@/shared/ui/typography/TextArea";
import {Button} from "@/shared/ui/button/Button";
import {useRouter, usePathname} from "next/navigation";

export default function MainLayout({children}: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const handleBackToDiseases = () => {
        if (typeof window !== "undefined" && window.history.length > 1) {
            router.back();
            return;
        }
        router.push("/diseases");
    };

    const topBarMeta = (() => {
        if (pathname === "/") {
            return {
                label: "داشبورد",
                title: "خانه",
                description: "مدیریت سریع مسیرهای اصلی درمان",
                action: (
                    <Button
                        variant="iconOutline"
                        size="icon"
                        aria-label="پروفایل"
                        onClick={() => router.push("/profile")}
                    >
                        <ProfileIcon className="h-5 w-5"/>
                    </Button>
                ),
            };
        }

        if (pathname?.startsWith("/visit")) {
            return {
                label: "ویزیت",
                title: "ویزیت درمانی هوشمند",
                description: "تحلیل، ثبت درمان و مدیریت جلسه",
            };
        }

        if (pathname?.startsWith("/history")) {
            return {
                label: "تاریخچه",
                title: "سوابق درمان",
                description: "مشاهده روند جلسات و پیشرفت کلاینت",
            };
        }

        if (pathname === "/diseases") {
            return {
                label: "مرجع بیماری‌ها",
                title: "بیماری‌های پوستی",
                description: "علائم، شدت و راهنمای درمان",
            };
        }

        if (pathname?.startsWith("/diseases/")) {
            return {
                label: "جزئیات",
                title: "اطلاعات بیماری",
                description: "بررسی علائم، علل و درمان",
                action: (
                    <Button
                        variant="iconGhost"
                        size="sm"
                        onClick={handleBackToDiseases}
                    >
                        بازگشت
                    </Button>
                ),
            };
        }

        if (pathname?.startsWith("/workspace")) {
            return {
                label: "کارشناس",
                title: "پنل مدیریت درمان",
                description: "ثبت کلاینت و اجرای فرایند درمان",
            };
        }

        if (pathname?.startsWith("/profile")) {
            return {
                label: "پروفایل کارشناس",
                title: "پروفایل Expert",
                description: "تنظیمات فردی و ترجیحات برنامه",
            };
        }

        return {
            label: "سامانه",
            title: "پلتفرم مراقبت پوست",
            description: "مدیریت هوشمند فرایند درمان",
        };
    })();

    const navItems = [
        {
            id: "home",
            label: "خانه",
            icon: <HomeIcon/>,
            onClick: () => router.push("/"),
        },
        {
            id: "visit",
            label: "ویزیت",
            icon: <ScanIcon/>,
            onClick: () => router.push("/visit"),
        },
        {
            id: "history",
            label: "تاریخچه",
            icon: <HistoryIcon/>,
            onClick: () => router.push("/history"),
        },
        {
            id: "profile",
            label: "پروفایل",
            icon: <ProfileIcon/>,
            onClick: () => router.push("/profile"),
        },
    ];

    const getActiveId = () => {
        if (pathname === "/") return "home";
        if (pathname?.startsWith("/visit") || pathname?.startsWith("/scan")) return "visit";
        if (pathname?.startsWith("/history")) return "history";
        if (pathname?.startsWith("/profile")) return "profile";
        return "home";
    };

    const appNameFa = "همراه پوست";

    return (
        <>
            <main className="mx-auto w-full max-w-md px-4 pb-[calc(var(--layout-bottom-nav-height)+24px)] pt-4">
                <div className="sticky top-2 z-30 mb-2 rounded-2xl border border-neutral-200/80 bg-white/90 px-3.5 py-2.5 shadow-soft backdrop-blur">
                    <div className="flex items-center justify-between gap-2.5">
                        <button
                            type="button"
                            onClick={() => router.push("/")}
                            className="group shrink-0 p-0"
                            aria-label={appNameFa}
                            title={appNameFa}
                        >
                            <img
                                src="/icons/logo.png"
                                alt={appNameFa}
                                className="h-9 w-9 shrink-0 transition-all group-hover:opacity-90 group-active:scale-95"
                            />
                        </button>

                        <div className="min-w-0 flex-1 space-y-0.5">
                            <TextArea variant="caption" className="text-neutral-600">
                                {topBarMeta.label}
                            </TextArea>
                            <TextArea variant="body2" className="truncate text-neutral-900">
                                {topBarMeta.title}
                            </TextArea>
                        </div>

                        {topBarMeta.action ? <div className="shrink-0">{topBarMeta.action}</div> : null}
                    </div>
                </div>
                {children}
            </main>
            <BottomNav items={navItems} activeId={getActiveId()}/>
        </>
    );
}
