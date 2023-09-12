'use client';

import React, { useRef } from 'react';

import Image from 'next/image';

import useAccordionPanel from './hooks/useAccordionPanel';
import { AccordionPanelProps } from './interface';

const AccordionPanel = (props: AccordionPanelProps) => {
  const { children, header, onItemClick, isActive } = props;
  const { panelKey } = useAccordionPanel(props);
  const expanded = useRef(isActive);

  return (
    <div aria-hidden className="overflow-hidden bg-white">
      {/* ======================== Collapse Panel ======================== */}
      <div
        aria-hidden
        className="no-select relative z-10 flex cursor-pointer items-center justify-between bg-slate-100 px-4 py-3"
        onClick={() => onItemClick?.(panelKey)}
      >
        {header}
        <Image
          src="/assets/icons/general/chevron-down-ic.svg"
          alt=""
          width={14}
          height={14}
          className={`transition-transform duration-200 ${isActive ? 'rotate-180' : 'rotate-0'}`}
        />
      </div>
      {/* ======================== Collapse Content ======================== */}
      <div
        id={panelKey}
        className={`overflow-hidden transition-all duration-200 ease-in-out ${!expanded.current && 'h-0'}`}
      >
        <div>{children}</div>
      </div>
    </div>
  );
};

export default AccordionPanel;
