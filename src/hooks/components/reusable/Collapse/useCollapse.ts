import { useCallback, useEffect, useRef, useState } from 'react';

import { ICollapse } from '@components/reusable/Collapse/interface';

const useCollapse = (props: ICollapse) => {
  const { panelKey = Math.random().toString() } = props;
  const [activeKeys, setActiveKeys] = useState(false);
  const isFirstLoad = useRef(true);

  const onChangeActive = useCallback(() => {
    const box = document.getElementById(panelKey) as any;
    box.style.height = `${box?.firstChild?.clientHeight}px`;
    box.classList.toggle('h-0');
    const duration = activeKeys ? 200 : 0;
    const delay = setTimeout(() => {
      box.style.height = '';
    }, duration);

    return () => {
      clearTimeout(delay);
    };
  }, [activeKeys, panelKey]);

  const onClickPanel = () => {
    setActiveKeys(!activeKeys);
  };

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    onChangeActive();
  }, [onChangeActive]);

  return { activeKeys, onClickPanel, panelKey };
};

export default useCollapse;
