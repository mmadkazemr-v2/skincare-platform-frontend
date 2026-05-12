import React from "react";
import { SearchBar } from "@/shared/ui/search-bar";

interface HomeSearchSectionProps {
  value: string;
  onChange: (value: string) => void;
}

export function HomeSearchSection({ value, onChange }: HomeSearchSectionProps) {
  return (
    <SearchBar
      value={value}
      onChange={onChange}
      placeholder="جستجوی بیماری یا علائم..."
      className="rounded-xl bg-white/80"
    />
  );
}
