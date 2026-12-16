import { type ButtonHTMLAttributes } from 'react';
import { Icon } from './Icon';
import { ICON_BUTTON_STYLE } from './constants';

type IconButtonProps = {
  name: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function IconButton({ name, className, ...props }: IconButtonProps) {
  return (
    <button {...props} className={className || ICON_BUTTON_STYLE}>
      <Icon name={name} />
    </button>
  );
}
