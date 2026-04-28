"use client";

import React, {useState} from "react";
import {Card} from "@/shared/ui/card/Card";
import {TextArea} from "@/shared/ui/typography/TextArea";
import {Input} from "@/shared/ui/input/Input";
import {Button} from "@/shared/ui/button/Button";
import {useRouter} from "next/navigation";

export default function LoginPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.username || !formData.password) return;

        setIsLoading(true);

        setTimeout(() => {
            setIsLoading(false);
            router.push("/");
        }, 1200);
    };

    return (
        <div className="min-h-[calc(100vh-7.5rem)] flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-sm space-y-8">

                {/* Header Section */}
                <div className="space-y-4 text-center">

                    {/* Logo */}
                    <div
                        className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-primary-600 text-white text-2xl font-bold shadow-md shadow-primary-900/10">
                        S
                    </div>

                    <div className="space-y-2">
                        <TextArea variant="title" className="text-neutral-900">
                            ورود به پنل درمان
                        </TextArea>

                        <TextArea variant="body" className="text-neutral-500 leading-relaxed">
                            درمان بهتر، با دید دقیق‌تر
                        </TextArea>
                    </div>
                </div>

                {/* Card */}
                <Card className="border border-neutral-200 bg-white shadow-lg shadow-neutral-800/5">
                    <form onSubmit={handleSubmit} className="space-y-6 p-6">

                        <div className="space-y-5">
                            <Input
                                id="login-username"
                                label="نام کاربری"
                                type="text"
                                placeholder="username"
                                autoFocus
                                value={formData.username}
                                onChange={(e) =>
                                    setFormData({...formData, username: e.target.value})
                                }
                                required
                            />

                            <Input
                                id="login-password"
                                label="رمز عبور"
                                type="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) =>
                                    setFormData({...formData, password: e.target.value})
                                }
                                required
                            />

                            <div className="flex items-center justify-between text-sm">
                                <label className="flex cursor-pointer items-center gap-2">
                                    <input
                                        type="checkbox"
                                        className="h-4 w-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                                    />
                                    <span className="text-neutral-600">مرا به خاطر بسپار</span>
                                </label>

                                <button
                                    type="button"
                                    className="font-medium text-primary-700 hover:text-primary-800 transition-colors"
                                >
                                    فراموشی رمز عبور؟
                                </button>
                            </div>
                        </div>

                        <Button type="submit" fullWidth disabled={isLoading}>
                            {isLoading ? "در حال ورود..." : "ورود به سیستم"}
                        </Button>
                    </form>
                </Card>

                {/* Footer Note */}
                <div className="rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-center">
                    <TextArea variant="caption" className="text-neutral-600">
                        ثبت نام کاربران تنها توسط مدیر سیستم انجام می‌شود.
                    </TextArea>
                </div>

            </div>
        </div>
    );
}
