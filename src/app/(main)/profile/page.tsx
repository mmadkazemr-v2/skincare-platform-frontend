"use client";

import React, {useState} from "react";
import {Card} from "@/shared/ui/card/Card";
import {TextArea} from "@/shared/ui/typography/TextArea";
import {Button} from "@/shared/ui/button/Button";
import {ChevronRightIcon} from "@/shared/ui/icons";
import {ConfirmationModal} from "@/shared/ui/feedback/modal";
import {usePathname, useRouter} from "next/navigation";

export default function ProfilePage() {
    const router = useRouter();
    const pathname = usePathname();
    const [activeMenu, setActiveMenu] = useState<string>("personal");
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

    const menuItems = [
        {id: "personal", title: "اطلاعات شخصی", description: "ویرایش نام، ایمیل و شماره تماس", icon: "👤"},
        {id: "medical", title: "سوابق پزشکی", description: "بیماری‌ها و آلرژی‌های شناخته شده", icon: "📋"},
        {id: "notifications", title: "اعلان‌ها", description: "مدیریت اعلان‌های برنامه", icon: "🔔"},
        {id: "privacy", title: "حریم خصوصی", description: "تنظیمات امنیتی و حریم خصوصی", icon: "🔒"},
        {id: "language", title: "زبان", description: "انتخاب زبان برنامه", icon: "🌐"},
        {id: "help", title: "راهنما و پشتیبانی", description: "سوالات متداول و تماس با پشتیبانی", icon: "❓"},
        {id: "about", title: "درباره برنامه", description: "نسخه 1.0.0", icon: "ℹ️"},
    ];

    const menuRoutes: Record<string, string> = {
        personal: "/profile",
        medical: "/history",
        notifications: "/history",
        privacy: "/profile",
        language: "/profile",
        help: "/history",
        about: "/profile",
    };

    const stats = [
        {label: "ویزیت‌ها", value: "12"},
        {label: "مشاوره‌ها", value: "5"},
        {label: "روز استفاده", value: "45"},
    ];

    return (
        <div className="space-y-6 py-6">

            {/* Header */}
            <Card
                className="border-none bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 text-white shadow-lg shadow-neutral-900/20">
                <div className="p-6 space-y-4">
                    <div className="flex items-center gap-4">
                        <div
                            className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-3xl font-bold text-white ring-4 ring-white/20">
                            م
                        </div>

                        <div className="flex-1">
                            <TextArea variant="subtitle" className="text-white">
                                محمد رضایی
                            </TextArea>

                            {/* اصلاح رنگ ایمیل */}
                            <TextArea variant="caption" className="text-primary-50/90">
                                mohammad@example.com
                            </TextArea>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
                        {stats.map((stat) => (
                            <div key={stat.label} className="text-center">
                                <TextArea variant="subtitle" className="text-white">
                                    {stat.value}
                                </TextArea>
                                <TextArea variant="caption" className="text-primary-50/80">
                                    {stat.label}
                                </TextArea>
                            </div>
                        ))}
                    </div>
                </div>
            </Card>

            {/* Menu list */}
            <div className="space-y-3">
                {menuItems.map((item) => (
                    <Card
                        key={item.id}
                        onClick={() => {
                            setActiveMenu(item.id);
                            const targetRoute = menuRoutes[item.id] || "/profile";
                            if (targetRoute !== pathname) router.push(targetRoute);
                        }}
                        className={`border transition-all hover:shadow-md active:scale-[0.99] ${
                            activeMenu === item.id
                                ? "border-primary-200 bg-primary-50/80 shadow-sm ring-1 ring-primary-200"
                                : "border-neutral-100 shadow-sm"
                        }`}
                    >
                        <div className="flex items-center gap-4 p-4">
                            <div
                                className="flex h-11 w-11 items-center justify-center rounded-xl bg-neutral-100 text-2xl">
                                {item.icon}
                            </div>

                            <div className="flex-1">
                                <TextArea variant="body" className="text-neutral-900">
                                    {item.title}
                                </TextArea>
                                <TextArea variant="caption" className="text-neutral-500">
                                    {item.description}
                                </TextArea>
                            </div>

                            <ChevronRightIcon className="w-5 h-5 text-neutral-400"/>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Logout button */}
            <Button variant="danger" fullWidth onClick={() => setShowLogoutConfirm(true)}>
                خروج از پنل Expert
            </Button>

            <ConfirmationModal
                open={showLogoutConfirm}
                onClose={() => setShowLogoutConfirm(false)}
                onConfirm={() => router.push("/login")}
                title="خروج از پنل Expert"
                description="آیا مطمئن هستید که می‌خواهید از حساب خود خارج شوید؟"
                confirmLabel="خروج"
                cancelLabel="انصراف"
                destructive
                confirmButtonClassName="bg-error-600 hover:bg-error-700 text-white ring-1 ring-error-300"
            />

            {/* Premium CTA */}
            <Card className="border-primary-200 bg-primary-50">
                <div className="p-4 text-center-y-2">
                    <TextArea variant="body" className="text-primary-900">
                        🎉 به نسخه پریمیوم ارتقا دهید
                    </TextArea>

                    <TextArea variant="caption" className="text-primary-700">
                        دسترسی نامحدود به ماوره‌ها و امکانات ویژه
                    </TextArea>
                </div>
            </Card>
        </div>
    );
}
