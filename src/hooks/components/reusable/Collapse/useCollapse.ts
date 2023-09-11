import { useState } from 'react';

import { ICollapse } from '@components/reusable/Collapse/interface';

const useCollapse = (props: ICollapse) => {
  const { panelKey = Math.random().toString() } = props;
  const [activeKeys, setActiveKeys] = useState(true);

  const updateStyleHeight = () => {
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
    updateStyleHeight();
    setActiveKeys(!activeKeys);
  };

  return { activeKeys, onClickPanel, panelKey };
};

export default useCollapse;
