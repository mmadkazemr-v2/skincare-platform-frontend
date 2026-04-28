"use client";

import React, { useState } from "react";
import { Modal } from "./Modal";
import { Button } from "@/shared/ui/button/Button";
import { DateInput } from "@/shared/ui/form/DateInput";
import { Select } from "@/shared/ui/select/Select";
import { NumberInput } from "@/shared/ui/form/NumberInput";
import { Textarea } from "@/shared/ui/form/Textarea";
import { ImageUpload } from "@/shared/ui/form/ImageUpload";

interface TreatmentSessionFormData {
  date: string;
  treatmentType: string;
  severity: number | undefined;
  notes: string;
  image: File | null;
}

interface TreatmentSessionModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: TreatmentSessionFormData) => void;
}

export const TreatmentSessionModal: React.FC<TreatmentSessionModalProps> = ({
  open,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState<TreatmentSessionFormData>({
    date: "",
    treatmentType: "",
    severity: undefined,
    notes: "",
    image: null,
  });

  return (
    <Modal open={open} onClose={onClose} title="ثبت جلسه درمان" size="lg">
      <div className="space-y-3">
        <DateInput
          id="session-date"
          label="تاریخ جلسه"
          value={form.date}
          onChange={(event) => setForm((prev) => ({ ...prev, date: event.target.value }))}
        />

        <Select
          id="session-treatment-type"
          label="نوع درمان"
          value={form.treatmentType}
          onChange={(value) => setForm((prev) => ({ ...prev, treatmentType: value }))}
          options={[
            { value: "hydrating", label: "Hydrating" },
            { value: "anti-acne", label: "Anti Acne" },
            { value: "pigmentation-care", label: "Pigmentation Care" },
          ]}
          placeholder="انتخاب نوع درمان"
        />

        <NumberInput
          id="session-severity"
          label="شدت (0 تا 10)"
          min={0}
          max={10}
          value={form.severity}
          onValueChange={(value) => setForm((prev) => ({ ...prev, severity: value }))}
        />

        <Textarea
          id="session-notes"
          label="یادداشت"
          value={form.notes}
          onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
        />

        <ImageUpload
          id="session-image"
          label="آپلود تصویر"
          helperText="تصویر قبل یا بعد درمان"
          onFileChange={(file) => setForm((prev) => ({ ...prev, image: file }))}
        />

        <div className="flex justify-end gap-3 pt-1">
          <Button variant="secondary" onClick={onClose}>
            انصراف
          </Button>
          <Button
            onClick={() => {
              onSave(form);
              onClose();
            }}
          >
            ذخیره
          </Button>
        </div>
      </div>
    </Modal>
  );
};
