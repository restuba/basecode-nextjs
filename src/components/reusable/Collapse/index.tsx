'use client';

import React from 'react';

import Image from 'next/image';

import useCollapse from '@hooks/components/reusable/Collapse/useCollapse';

import { ICollapse } from './interface';

const Collapse = (props: ICollapse) => {
  const { children, header } = props;
  const { activeKeys, onClickPanel, panelKey } = useCollapse(props);

  return (
    <div aria-hidden className="overflow-hidden bg-white">
      {/* collapse panel */}
      <div
        aria-hidden
        className="no-select relative z-10 flex cursor-pointer items-center justify-between bg-slate-100 px-4 py-3"
        onClick={() => onClickPanel()}
      >
        {header}
        <Image
          src="/assets/icons/general/chevron-down-ic.svg"
          alt=""
          width={14}
          height={14}
          className={`transition-transform duration-200 ${activeKeys ? 'rotate-180' : 'rotate-0'}`}
        />
      </div>
      {/* collapse content */}
      <div id={panelKey} className={`overflow-hidden transition-all duration-200 ease-in-out ${!activeKeys && 'h-0'}`}>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Collapse;
