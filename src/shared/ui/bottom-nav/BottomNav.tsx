"use client";

import React from "react";
import { cn } from "@/shared/utils/cn";

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}

interface BottomNavProps {
  items: NavItem[];
  activeId?: string;
  className?: string;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  items,
  activeId,
  className,
}) => {
  return (
    <nav
      className={cn(
        "fixed bottom-2 left-0 right-0 z-50 px-3",
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-md items-center justify-around rounded-lg border border-neutral-200/90 bg-white/95 px-1 shadow-soft backdrop-blur-sm">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              onClick={item.onClick}
              className={cn(
                "flex min-w-[68px] flex-col items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold transition-all",
                isActive
                  ? "bg-primary-600 text-white shadow-soft"
                  : "text-neutral-600 hover:bg-primary-50 hover:text-neutral-800"
              )}
            >
              <div className={cn("h-5 w-5", isActive && "scale-105 transition-transform")}>
                {item.icon}
              </div>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
