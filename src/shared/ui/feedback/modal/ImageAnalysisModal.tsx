"use client";

import React, { useState } from "react";
import { Modal } from "./Modal";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button/Button";

interface ImageAnalysisModalProps {
  open: boolean;
  onClose: () => void;
  image: string;
  acneLevel: string;
  pigmentation: string;
  redness: string;
  recommendation?: string;
}

export const ImageAnalysisModal: React.FC<ImageAnalysisModalProps> = ({
  open,
  onClose,
  image,
  acneLevel,
  pigmentation,
  redness,
  recommendation,
}) => {
  const [zoomed, setZoomed] = useState(false);

  return (
    <Modal open={open} onClose={onClose} title="نتیجه تحلیل تصویر پوست" size="lg">
      <div className="space-y-4">
        <div className="overflow-hidden rounded-card border border-neutral-200 bg-neutral-100">
          <img
            src={image}
            alt="Skin analysis"
            className={`h-64 w-full cursor-zoom-in object-cover transition-transform duration-300 ${
              zoomed ? "scale-125" : "scale-100"
            }`}
            onClick={() => setZoomed((value) => !value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="space-y-1 rounded-md border border-neutral-200 p-3">
            <p className="text-caption text-neutral-600">Acne</p>
            <Badge variant="warning">{acneLevel}</Badge>
          </div>
          <div className="space-y-1 rounded-md border border-neutral-200 p-3">
            <p className="text-caption text-neutral-600">Pigmentation</p>
            <Badge variant="info">{pigmentation}</Badge>
          </div>
          <div className="space-y-1 rounded-md border border-neutral-200 p-3">
            <p className="text-caption text-neutral-600">Redness</p>
            <Badge variant="danger">{redness}</Badge>
          </div>
        </div>

        {recommendation && (
          <div className="rounded-md bg-primary-50 p-3 text-body2 text-neutral-800">
            توصیه: {recommendation}
          </div>
        )}

        <div className="flex justify-end">
          <Button variant="secondary" onClick={onClose}>
            بستن
          </Button>
        </div>
      </div>
    </Modal>
  );
};
