'use client';

import React from 'react';
import { useToast } from '../../../hooks/use-toast';
import { Toast } from './Toast';

export const ToastContainer: React.FC = () => {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => dismiss(toast.id)}
        />
      ))}
    </div>
  );
};
