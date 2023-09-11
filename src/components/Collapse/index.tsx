'use client';

import React, { useState } from 'react';

import Image from 'next/image';

interface ICollapse {
  children: React.ReactNode;
  panelKey: string;
  header: string | React.ReactNode;
}

const Collapse = (props: ICollapse) => {
  const { children, panelKey = Math.random().toString(), header } = props;
  const [activeKeys, setActiveKeys] = useState(true);

  const addStyleHeight = () => {
    const box = document.getElementById(panelKey) as any;
    box.style.height = `${box?.firstChild?.clientHeight}px`;
    box.classList.toggle('h-0');
    const duration = 200;
    const delay = setTimeout(() => {
      if (box instanceof HTMLElement) {
        box.style.height = '';
      }
    }, duration);

    return () => {
      clearTimeout(delay);
    };
  };

  const onClickPanel = () => {
    addStyleHeight();
    setActiveKeys(!activeKeys);
  };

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
