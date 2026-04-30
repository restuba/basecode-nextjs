'use client';

import { Children, isValidElement, useCallback, useState } from 'react';
import type { ReactElement } from 'react';

import cn from '@helpers/cn';

import InkBar from './InkBar';
import type { TabPanelProps, TabsProps } from './interface';
import ScrollButton from './ScrollButton';
import TabButton from './TabButton';
import TabPanel from './TabPanel';
import useScrollable from './useScrollable';

function Tabs({ value: controlledValue, defaultValue, onChange, items, variant = 'standard', allowScrollButtonsMobile = false, centered = false, className = '', children }: TabsProps) {
  const firstValue = items[0]?.value ?? '';
  const [internalValue, setInternalValue] = useState(defaultValue ?? firstValue);
  const activeValue = controlledValue ?? internalValue;

  const { scrollRef, showLeftBtn, showRightBtn, onScrollLeft, onScrollRight } = useScrollable(variant);

  const onSelect = useCallback(
    (val: string) => {
      if (controlledValue === undefined) setInternalValue(val);
      onChange?.(val);
    },
    [controlledValue, onChange]
  );

  const isScrollable = variant === 'scrollable';
  const isFullWidth = variant === 'fullWidth';

  const panels = Children.toArray(children).filter((child): child is ReactElement<TabPanelProps> => isValidElement(child) && (child.type as { displayName?: string }).displayName === 'TabPanel');

  const activePanel = panels.find(p => p.props.value === activeValue);

  return (
    <>
      <div className={cn('relative flex border-b border-gray-200 dark:border-gray-700', className)}>
        {isScrollable && <ScrollButton direction="left" onClick={onScrollLeft} visible={showLeftBtn || allowScrollButtonsMobile} />}

        <div ref={scrollRef} className={cn('relative flex', isScrollable ? 'no-scrollbar overflow-x-auto' : isFullWidth ? 'flex-1' : '', centered && !isScrollable && 'justify-center')}>
          {items.map(item => (
            <TabButton key={item.value} {...item} isActive={item.value === activeValue} isFullWidth={isFullWidth} onClick={() => onSelect(item.value)} />
          ))}

          <InkBar containerRef={scrollRef} activeValue={activeValue} />
        </div>

        {isScrollable && <ScrollButton direction="right" onClick={onScrollRight} visible={showRightBtn || allowScrollButtonsMobile} />}
      </div>

      {activePanel}
    </>
  );
}

export default Tabs;
export { TabPanel };
