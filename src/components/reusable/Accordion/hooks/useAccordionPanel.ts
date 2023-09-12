import { useCallback, useEffect, useRef } from 'react';

import { AccordionPanelProps } from '../interface';

const useAccordionPanel = (props: AccordionPanelProps) => {
  const { isActive, panelKey } = props;
  const isFirstLoad = useRef(true);

  /**
   * @function onChangeActive
   * listener accordion panel style
   * will be update when is active has changed
   */
  const onChangeActive = useCallback(() => {
    const box = document.getElementById(panelKey) as any;
    box.style.height = `${box?.firstChild?.clientHeight}px`;
    box.classList.toggle('h-0');
    const duration = isActive ? 200 : 0;
    const delay = setTimeout(() => {
      box.style.height = '';
    }, duration);

    return () => {
      clearTimeout(delay);
    };
  }, [isActive, panelKey]);

  /**
   * @hooks on change active hooks
   * avoid update in first load
   */
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    onChangeActive();
  }, [onChangeActive]);

  return { panelKey };
};

export default useAccordionPanel;
