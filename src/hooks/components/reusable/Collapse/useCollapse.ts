import { useCallback, useEffect, useRef } from 'react';

import { ICollapse } from '@components/reusable/Collapse/interface';

const useCollapse = (props: ICollapse) => {
  const { panelKey, activeKey } = props;
  const isFirstLoad = useRef(true);

  const onChangeActive = useCallback(() => {
    const box = document.getElementById(panelKey) as any;
    box.style.height = `${box?.firstChild?.clientHeight}px`;
    box.classList.toggle('h-0');
    const duration = activeKey ? 200 : 0;
    const delay = setTimeout(() => {
      box.style.height = '';
    }, duration);

    return () => {
      clearTimeout(delay);
    };
  }, [activeKey, panelKey]);

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    onChangeActive();
  }, [onChangeActive]);

  return { panelKey };
};

export default useCollapse;
