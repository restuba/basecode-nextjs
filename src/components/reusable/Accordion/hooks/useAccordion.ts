import { useState } from 'react';

import { AccordionProps } from '../interface';

const useAccordion = (props: AccordionProps) => {
  const { accordion, defaultActiveKey = [] } = props;
  const [activeKey, setActiveKey] = useState<React.Key[]>(defaultActiveKey || []);

  /**
   * @function onItemClick
   * @param key => key of panel
   * has 2 condition ( accordion and basic collapsible )
   * @return setState
   */
  const onItemClick = (key: React.Key) => {
    setActiveKey(() => {
      if (accordion) return activeKey[0] === key ? [] : [key];

      const index = activeKey.indexOf(key);
      const isActive = index > -1;
      if (isActive) return activeKey.filter(item => item !== key);
      return [...activeKey, key];
    });
  };

  return { activeKey, onItemClick };
};

export default useAccordion;
