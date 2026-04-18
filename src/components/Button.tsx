import React from 'react';
import { IconType } from 'react-icons';
import '../styles/Button.css';

type Variant = 'primary' | 'success' | 'danger' | 'warning' | 'secondary';

interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: Variant;
  type?: 'button' | 'submit';
  fullWidth?: boolean;
  disabled?: boolean;
  icon?: IconType;
}

export default function Button({
  label,
  onClick,
  variant = 'primary',
  type = 'button',
  fullWidth = false,
  disabled = false,
  icon: Icon,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant} ${fullWidth ? 'btn-full' : ''}`}
    >
      {Icon && <Icon style={{ marginRight: 6, fontSize: 16, verticalAlign: 'middle' }} />}
      <span style={{ verticalAlign: 'middle' }}>{label}</span>
    </button>
  );
}