import React from 'react';
import { Menu, X } from 'lucide-react'; 

interface NavButtonProps {
  isOpen?: boolean; // Made optional if you only want text
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  children?: React.ReactNode; // Allows custom text or icons
}

export const NavButton: React.FC<NavButtonProps> = ({ 
  isOpen, 
  onClick, 
  variant = 'primary',
  children
}) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md p-2  transition-colors gap-2";
  
  const variantClasses = variant === 'primary'
    ? "bg-brand-navy text-white hover:bg-opacity-90"
    : "border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white";

  return (
    <button 
      className={`${baseClasses} ${variantClasses}`} 
      onClick={onClick} 
      aria-label="Toggle navigation"
    >
      {/* If children exist, show them. Otherwise, default to the menu/X icons */}
      {children ? children : (isOpen ? <X className="size-5" /> : <Menu className="size-5" />)}
    </button>
  );
};
