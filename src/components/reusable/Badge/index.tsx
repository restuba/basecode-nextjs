'use client';

import React, { forwardRef } from 'react';

import classNames from 'classnames';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  children?: React.ReactNode;
  effect?: boolean;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(({ title, children, effect = true, className, style, id, ...rest }, ref) => {
  return (
    <div
      id={id || 'badge'}
      ref={ref}
      className={classNames('inline-flex items-center px-5 py-3 rounded-full border text-sm font-semibold', 'bg-black text-white', effect && 'shine-animation', className)}
      style={style}
      {...rest}
    >
      {title}
      {children}
    </div>
  );
});

Badge.displayName = 'Badge';
export { Badge };
