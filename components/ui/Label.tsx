import { type ReactNode } from 'react';

type LabelProps = {
  text: string;
  children: ReactNode;
};

export function Label({ text, children }: LabelProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
        {text}
      </span>
      {children}
    </label>
  );
}
