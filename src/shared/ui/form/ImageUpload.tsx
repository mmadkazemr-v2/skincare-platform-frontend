"use client";

import React, { useEffect, useMemo, useState } from "react";
import { cn } from "@/shared/utils/cn";
import { FormField } from "./FormField";

interface ImageUploadProps {
  id?: string;
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  onFileChange?: (file: File | null) => void;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  id,
  label,
  helperText,
  error,
  required,
  disabled,
  className,
  onFileChange,
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const preview = useMemo(() => {
    if (!file) return null;
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const applyFile = (nextFile: File | null) => {
    setFile(nextFile);
    onFileChange?.(nextFile);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null;
    applyFile(selected);
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragOver(false);
    if (disabled) return;

    const selected = event.dataTransfer.files?.[0] ?? null;
    if (!selected || !selected.type.startsWith("image/")) return;
    applyFile(selected);
  };

  return (
    <FormField id={id} label={label} helperText={helperText} error={error} required={required} className={className}>
      <label
        htmlFor={id}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-5 text-center transition-all",
          "border-neutral-300 bg-neutral-50 hover:border-primary-500 hover:bg-primary-50/40",
          dragOver && "border-primary-500 bg-primary-50",
          disabled && "cursor-not-allowed opacity-60"
        )}
      >
        <span className="text-body2 font-medium text-neutral-800">
          {file ? "تصویر انتخاب شد" : "تصویر قبل/بعد درمان را بارگذاری کنید"}
        </span>
        <span className="text-caption text-neutral-600">Drag & Drop یا انتخاب از گالری</span>

        {preview && (
          <img
            src={preview}
            alt="پیش نمایش تصویر"
            className="mt-2 h-28 w-full max-w-[220px] rounded-md border border-neutral-200 object-cover"
          />
        )}
      </label>

      <input
        id={id}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleInputChange}
        disabled={disabled}
        required={required && !file}
        className="hidden"
      />
    </FormField>
  );
};
