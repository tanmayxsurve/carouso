import { type InputHTMLAttributes } from 'react';
import { INPUT_STYLE } from './constants';

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return <input {...props} className={className || INPUT_STYLE} />;
}
