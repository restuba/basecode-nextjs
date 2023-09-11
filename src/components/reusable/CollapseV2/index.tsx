'use client';

import React from 'react';

import Image from 'next/image';

import { ICollapse } from './interface';

const CollapseV2 = (props: ICollapse) => {
  const { children, header, isActive, onClickPanel } = props;
  return (
    <div aria-hidden className="overflow-hidden bg-white">
      {/* collapse panel */}
      <div
        aria-hidden
        className="no-select relative z-10 flex cursor-pointer items-center justify-between gap-x-4 bg-slate-100 px-4 py-3"
      >
        <input
          type="checkbox"
          checked={isActive}
          className="absolute h-full w-full bg-red-300 opacity-0"
          onClick={() => {
            onClickPanel?.();
          }}
        />
        {header}
        <Image
          src="/assets/icons/general/chevron-down-ic.svg"
          alt=""
          width={14}
          height={14}
          className={`transition-all duration-200 ${isActive ? 'rotate-180' : 'rotate-0'}`}
        />
      </div>
      {/* collapse content */}
      <div
        aria-checked={isActive}
        className="max-h-0 -translate-y-3 overflow-hidden opacity-0 transition-all duration-300 ease-in-out aria-checked:max-h-[1000px] aria-checked:translate-y-0 aria-checked:opacity-100"
      >
        <div>{children}</div>
      </div>
    </div>
  );
};

export default CollapseV2;
