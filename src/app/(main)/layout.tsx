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

    return (
        <>
            <main className="mx-auto w-full max-w-md px-4 pb-[calc(var(--layout-bottom-nav-height)+24px)] pt-5">
                <div className="sticky top-2 z-30 mb-2 rounded-2xl border border-neutral-200/80 bg-white/90 px-4 py-3 shadow-soft backdrop-blur">
                    <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0 space-y-0.5">
                            <TextArea variant="caption" className="text-neutral-600">
                                {topBarMeta.label}
                            </TextArea>
                            <TextArea variant="subtitle" className="truncate text-neutral-900">
                                {topBarMeta.title}
                            </TextArea>
                            <TextArea variant="caption" className="truncate text-neutral-600">
                                {topBarMeta.description}
                            </TextArea>
                        </div>
                        {topBarMeta.action}
                    </div>
                </div>
                {children}
            </main>
            <BottomNav items={navItems} activeId={getActiveId()}/>
        </>
    );
}
