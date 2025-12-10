import React from 'react';
import { LucideIcon } from 'lucide-react';

interface AccessibleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  subLabel?: string;
  icon?: LucideIcon;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  fullWidth?: boolean;
  highContrast?: boolean;
}

const AccessibleButton: React.FC<AccessibleButtonProps> = ({
  label,
  subLabel,
  icon: Icon,
  variant = 'primary',
  fullWidth = true,
  highContrast = false,
  className = '',
  onClick,
  ...props
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Haptic Feedback
    if (navigator.vibrate) {
      navigator.vibrate(15); // Short vibration
    }
    if (onClick) {
      onClick(e);
    }
  };

  const baseClasses = "relative flex items-center justify-center gap-4 rounded-xl font-bold transition-all active:scale-95 focus:outline-none min-h-[80px] p-6 text-xl";
  
  // High Contrast Override Styles
  const highContrastStyles = {
    primary: "bg-black text-yellow-400 border-4 border-yellow-400 hover:bg-gray-900 focus:ring-4 focus:ring-white",
    secondary: "bg-yellow-400 text-black border-4 border-black hover:bg-yellow-500 focus:ring-4 focus:ring-white",
    danger: "bg-red-900 text-white border-4 border-white hover:bg-red-800 focus:ring-4 focus:ring-yellow-400",
    ghost: "bg-transparent text-yellow-400 border-2 border-yellow-400 hover:bg-gray-900"
  };

  // Standard Styles
  const standardStyles = {
    primary: "bg-[#1a237e] text-white shadow-lg border-2 border-[#1a237e] hover:bg-[#283593] focus:ring-4 focus:ring-yellow-400",
    secondary: "bg-white text-[#1a237e] border-4 border-[#1a237e] hover:bg-gray-50 focus:ring-4 focus:ring-yellow-400",
    danger: "bg-red-700 text-white border-2 border-red-900 hover:bg-red-800 focus:ring-4 focus:ring-yellow-400",
    ghost: "bg-transparent text-[#1a237e] border-2 border-transparent hover:bg-gray-100 focus:ring-4 focus:ring-yellow-400"
  };

  const selectedStyles = highContrast ? highContrastStyles : standardStyles;
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseClasses} ${selectedStyles[variant]} ${widthClass} ${className}`}
      aria-label={subLabel ? `${label}, ${subLabel}` : label}
      type="button"
      onClick={handleClick}
      {...props}
    >
      {Icon && <Icon size={32} strokeWidth={2.5} />}
      <div className="flex flex-col items-start text-left">
        <span className="leading-tight">{label}</span>
        {subLabel && (
          <span className="text-base font-normal opacity-90 leading-tight mt-1">{subLabel}</span>
        )}
      </div>
    </button>
  );
};

export default AccessibleButton;