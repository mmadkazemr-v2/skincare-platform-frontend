import type { ValidationRule } from "./index";

export const medicalValidationMessages = {
  requiredSkinType: "لطفا نوع پوست را انتخاب کنید.",
  noFutureDate: "تاریخ آینده قابل انتخاب نیست.",
  numberRange: "عدد باید بین 0 تا 10 باشد.",
  requiredImage: "آپلود عکس ضروری است.",
  invalidValue: "لطفا یک مقدار معتبر وارد کنید.",
} as const;

export const medicalValidators = {
  skinTypeRequired: (
    message = medicalValidationMessages.requiredSkinType
  ): ValidationRule<string> => ({
    validate: (value) => Boolean(value && value.trim()),
    message,
  }),

  noFutureDate: (
    message = medicalValidationMessages.noFutureDate
  ): ValidationRule<string> => ({
    validate: (value) => {
      if (!value) return true;
      const selected = new Date(value);
      if (Number.isNaN(selected.getTime())) return false;

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      selected.setHours(0, 0, 0, 0);
      return selected <= today;
    },
    message,
  }),

  range0To10: (
    message = medicalValidationMessages.numberRange
  ): ValidationRule<number> => ({
    validate: (value) => typeof value === "number" && value >= 0 && value <= 10,
    message,
  }),

  imageRequired: (
    message = medicalValidationMessages.requiredImage
  ): ValidationRule<File | null | undefined> => ({
    validate: (value) => value instanceof File,
    message,
  }),

  validNumber: (
    message = medicalValidationMessages.invalidValue
  ): ValidationRule<number> => ({
    validate: (value) => typeof value === "number" && !Number.isNaN(value),
    message,
  }),
};
