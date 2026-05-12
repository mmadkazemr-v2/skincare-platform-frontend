import React from "react";
import { Modal } from "@/shared/ui/feedback/modal";
import { Button } from "@/shared/ui/button/Button";
import { cn } from "@/shared/utils/cn";
import { INPUT_CLASS_NAME } from "./constants";
import type { DiseaseForm, DiseaseView } from "./types";

interface DiseaseFormModalProps {
  open: boolean;
  title: string;
  isEdit: boolean;
  form: DiseaseForm;
  symptomsInput: string;
  categoryOrder: string[];
  isSubmitting: boolean;
  onClose: () => void;
  onSave: () => void;
  onFormChange: (nextForm: DiseaseForm) => void;
  onSymptomsInputChange: (value: string) => void;
}

export function DiseaseFormModal({
  open,
  title,
  isEdit,
  form,
  symptomsInput,
  categoryOrder,
  isSubmitting,
  onClose,
  onSave,
  onFormChange,
  onSymptomsInputChange,
}: DiseaseFormModalProps) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="md" panelClassName="rounded-card shadow-soft">
      <div className="mt-1 space-y-4">
        <div className="space-y-2">
          <label className="text-caption font-medium text-neutral-700">نام فارسی</label>
          <input
            value={form.name}
            onChange={(e) => onFormChange({ ...form, name: e.target.value })}
            placeholder="مثلاً آکنه"
            className={INPUT_CLASS_NAME}
          />
        </div>

        <div className="space-y-2">
          <label className="text-caption font-medium text-neutral-700">نام انگلیسی</label>
          <input
            dir="ltr"
            value={form.nameEn}
            onChange={(e) => onFormChange({ ...form, nameEn: e.target.value })}
            placeholder="e.g. Acne"
            className={INPUT_CLASS_NAME}
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <label className="text-caption font-medium text-neutral-700">دسته‌بندی</label>
            <select
              value={form.category}
              onChange={(e) => onFormChange({ ...form, category: e.target.value })}
              className={INPUT_CLASS_NAME}
            >
              {categoryOrder.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-caption font-medium text-neutral-700">شدت</label>
            <select
              value={form.severity}
              onChange={(e) =>
                onFormChange({
                  ...form,
                  severity: e.target.value as DiseaseView["severity"],
                })
              }
              className={INPUT_CLASS_NAME}
            >
              <option value="mild">خفیف</option>
              <option value="moderate">متوسط</option>
              <option value="severe">شدید</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-caption font-medium text-neutral-700">توضیحات</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => onFormChange({ ...form, description: e.target.value })}
            placeholder="توضیح مختصر بیماری"
            className={cn(INPUT_CLASS_NAME, "resize-none")}
          />
        </div>

        <div className="space-y-2">
          <label className="text-caption font-medium text-neutral-700">علائم</label>
          <input
            value={symptomsInput}
            onChange={(e) => onSymptomsInputChange(e.target.value)}
            placeholder="مثلاً: قرمزی، خارش، التهاب"
            className={INPUT_CLASS_NAME}
          />
        </div>

        <div className="space-y-2">
          <label className="text-caption font-medium text-neutral-700">شیوع</label>
          <input
            value={form.prevalence}
            onChange={(e) => onFormChange({ ...form, prevalence: e.target.value })}
            placeholder="مثلاً: شایع"
            className={INPUT_CLASS_NAME}
          />
        </div>

        <div className="flex gap-3 pt-1">
          <Button variant="secondary" onClick={onClose} className="flex-1">
            انصراف
          </Button>
          <Button
            variant="primary"
            className="flex-1"
            onClick={onSave}
            disabled={isSubmitting || !form.name.trim() || !form.nameEn.trim() || !form.description.trim()}
          >
            {isSubmitting ? "در حال ذخیره..." : isEdit ? "ذخیره تغییرات" : "افزودن بیماری"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
