"use client";

import React from "react";
import { Modal } from "./Modal";
import { Button } from "@/shared/ui/button/Button";

interface AlertModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  acknowledgeLabel?: string;
}

export const AlertModal: React.FC<AlertModalProps> = ({
  open,
  onClose,
  title,
  description,
  acknowledgeLabel = "باشه",
}) => {
  return (
    <Modal open={open} onClose={onClose} title={title} description={description} size="sm">
      <div className="mt-2 flex justify-end">
        <Button onClick={onClose}>{acknowledgeLabel}</Button>
      </div>
    </Modal>
  );
};
