/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

export type AlertType = 'error' | 'success' | 'info';

interface AlertProps {
  message: string;
  type?: AlertType;
  onClose?: () => void;
  autoClose?: boolean;
  autoCloseDelay?: number;
}

export default function Alert({ 
  message, 
  type = 'error', 
  onClose,
  autoClose = false,
  autoCloseDelay = 5000
}: AlertProps) {
  const config = {
    error: {
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/50',
      textColor: 'text-red-400',
      icon: AlertCircle,
    },
    success: {
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/50',
      textColor: 'text-green-400',
      icon: CheckCircle,
    },
    info: {
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/50',
      textColor: 'text-blue-400',
      icon: Info,
    },
  };

  const { bgColor, borderColor, textColor, icon: Icon } = config[type];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className={`${bgColor} ${borderColor} ${textColor} border rounded-lg p-4 flex items-start gap-3`}
        role="alert"
        aria-live="polite"
      >
        <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <p className="text-sm font-medium flex-1">{message}</p>
        {onClose && (
          <button
            onClick={onClose}
            className={`flex-shrink-0 p-1 rounded hover:bg-white/10 transition-colors ${textColor}`}
            aria-label="Close alert"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
