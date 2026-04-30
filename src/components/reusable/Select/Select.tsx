'use client';

import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';

import { createPortal } from 'react-dom';

import cn from '@helpers/cn';

import type { OptionType, SelectProps, SelectRef, SelectSize, SelectStatus, SelectVariant } from './interface';

// ─── Icons ───

function ChevronDown() {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function ClearSvg() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
    </svg>
  );
}

function CloseTag() {
  return (
    <svg width={10} height={10} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-20" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// ─── Sizes & variants ───

function getSizeClasses(size: SelectSize) {
  const map: Record<SelectSize, { wrapper: string; text: string }> = {
    small: { wrapper: 'min-h-8 px-2.5', text: 'text-sm' },
    medium: { wrapper: 'min-h-10 px-3', text: 'text-sm' },
    large: { wrapper: 'min-h-12 px-3', text: 'text-base' }
  };
  return map[size];
}

function getVariantClasses(variant: SelectVariant, status: SelectStatus, focused: boolean, disabled: boolean): string {
  if (disabled) {
    return 'border border-gray-300 bg-gray-100 cursor-not-allowed dark:border-gray-600 dark:bg-gray-800/50';
  }

  const statusColors = {
    error: { border: 'border-error-500', shadow: 'shadow-[0_0_0_2px_rgba(240,68,56,0.1)]' },
    warning: { border: 'border-warning-500', shadow: 'shadow-[0_0_0_2px_rgba(247,144,9,0.1)]' }
  };
  const st = status ? statusColors[status] : null;

  if (variant === 'borderless') return 'bg-transparent';

  if (variant === 'filled') {
    if (focused) return 'border border-primary bg-white shadow-[0_0_0_2px_rgba(33,150,243,0.1)] dark:bg-gray-800';
    return 'border border-transparent bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700';
  }

  // outlined
  if (st) return cn('border', st.border, 'bg-white dark:bg-gray-800', focused && st.shadow);
  if (focused) return 'border border-primary bg-white shadow-[0_0_0_2px_rgba(33,150,243,0.1)] dark:bg-gray-800';
  return 'border border-gray-300 bg-white hover:border-primary dark:border-gray-600 dark:bg-gray-800 dark:hover:border-primary';
}

// ─── Dropdown (portal) ───

function Dropdown({
  anchorRef,
  visible,
  children,
  className = '',
  placement = 'bottomLeft'
}: {
  anchorRef: React.RefObject<HTMLElement | null>;
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  placement?: 'bottomLeft' | 'topLeft';
}) {
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 });

  useEffect(() => {
    if (!visible || !anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    if (placement === 'topLeft') {
      setPos({ top: rect.top - 4, left: rect.left, width: rect.width });
    } else {
      setPos({ top: rect.bottom + 4, left: rect.left, width: rect.width });
    }
  }, [anchorRef, visible, placement]);

  if (!visible) return null;

  return createPortal(
    <div
      className={cn('animate-pop-in fixed z-9999 overflow-hidden rounded-lg border border-gray-100 bg-white py-1 shadow-xl dark:border-gray-700 dark:bg-gray-800', className)}
      data-select-dropdown
      style={{
        top: placement === 'topLeft' ? undefined : pos.top,
        bottom: placement === 'topLeft' ? `calc(100vh - ${pos.top}px)` : undefined,
        left: pos.left,
        width: pos.width,
        maxHeight: 256,
        overflowY: 'auto'
      }}
    >
      {children}
    </div>,
    document.body
  );
}

// ─── Component ───

const Select = forwardRef<SelectRef, SelectProps>(
  (
    {
      options = [],
      value: controlledValue,
      defaultValue,
      onChange,
      placeholder = 'Select...',
      disabled = false,
      loading = false,
      allowClear = false,
      showSearch = false,
      filterOption = true,
      notFoundContent,
      size = 'medium',
      variant = 'outlined',
      status,
      mode = 'single',
      maxTagCount,
      className = '',
      dropdownClassName = '',
      open: controlledOpen,
      onDropdownVisibleChange,
      onSearch,
      onClear,
      onBlur,
      onFocus,
      placement = 'bottomLeft',
      id
    },
    ref
  ) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [internalValue, setInternalValue] = useState<(string | number)[]>(() => {
      if (defaultValue === undefined) return [];
      return Array.isArray(defaultValue) ? defaultValue : [defaultValue];
    });
    const [internalOpen, setInternalOpen] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [focused, setFocused] = useState(false);

    const isControlledOpen = controlledOpen !== undefined;
    const isOpen = isControlledOpen ? controlledOpen : internalOpen;
    const isMultiple = mode === 'multiple' || mode === 'tags';

    const selectedValues: (string | number)[] = useMemo(() => {
      if (controlledValue !== undefined && controlledValue !== null && controlledValue !== '') {
        if (Array.isArray(controlledValue)) return controlledValue.filter(v => v !== '' && v !== null);
        return [controlledValue];
      }
      return internalValue;
    }, [controlledValue, internalValue]);

    useImperativeHandle(ref, () => ({
      focus: () => inputRef.current?.focus(),
      blur: () => inputRef.current?.blur()
    }));

    const setOpen = useCallback(
      (val: boolean) => {
        if (!isControlledOpen) setInternalOpen(val);
        onDropdownVisibleChange?.(val);
      },
      [isControlledOpen, onDropdownVisibleChange]
    );

    // Close on outside click
    useEffect(() => {
      if (!isOpen) return;
      const handler = (e: MouseEvent) => {
        const target = e.target as Node;
        if (containerRef.current?.contains(target)) return;
        const dropdown = (target as HTMLElement).closest?.('[data-select-dropdown]');
        if (dropdown) return;
        setOpen(false);
        setSearchText('');
      };
      document.addEventListener('mousedown', handler);
      return () => document.removeEventListener('mousedown', handler);
    }, [isOpen, setOpen]);

    const filteredOptions = useMemo(() => {
      if (!searchText || filterOption === false) return options;
      return options.filter(opt => {
        if (typeof filterOption === 'function') return filterOption(searchText, opt);
        const label = typeof opt.label === 'string' ? opt.label : String(opt.value);
        return label.toLowerCase().includes(searchText.toLowerCase());
      });
    }, [options, searchText, filterOption]);

    const handleSelect = useCallback(
      (optValue: string | number) => {
        if (isMultiple) {
          const next = selectedValues.includes(optValue) ? selectedValues.filter(v => v !== optValue) : [...selectedValues, optValue];
          setInternalValue(next);
          onChange?.(next);
          setSearchText('');
        } else {
          setInternalValue([optValue]);
          onChange?.(optValue);
          setOpen(false);
          setSearchText('');
        }
      },
      [isMultiple, selectedValues, onChange, setOpen]
    );

    const handleClear = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        setInternalValue([]);
        onChange?.(isMultiple ? [] : ('' as unknown as string | number));
        onClear?.();
        setSearchText('');
      },
      [onChange, isMultiple, onClear]
    );

    const handleRemoveTag = useCallback(
      (val: string | number, e: React.MouseEvent) => {
        e.stopPropagation();
        const next = selectedValues.filter(v => v !== val);
        setInternalValue(next);
        onChange?.(next);
      },
      [selectedValues, onChange]
    );

    const handleContainerClick = useCallback(() => {
      if (disabled) return;
      setOpen(!isOpen);
      if (showSearch) inputRef.current?.focus();
    }, [disabled, isOpen, setOpen, showSearch]);

    const handleSearchChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchText(e.target.value);
        onSearch?.(e.target.value);
        if (!isOpen) setOpen(true);
      },
      [isOpen, setOpen, onSearch]
    );

    const handleFocus = useCallback(() => {
      setFocused(true);
      onFocus?.();
    }, [onFocus]);

    const handleBlur = useCallback(() => {
      setFocused(false);
      onBlur?.();
    }, [onBlur]);

    const getLabel = (val: string | number): React.ReactNode => {
      const opt = options.find(o => o.value === val);
      return opt?.label ?? val;
    };

    const sizeConfig = getSizeClasses(size);
    const variantClasses = getVariantClasses(variant, status, focused || isOpen, disabled);
    const hasValue = selectedValues.length > 0;
    const showClearBtn = allowClear && hasValue && !disabled;

    const displayTags = maxTagCount !== undefined ? selectedValues.slice(0, maxTagCount) : selectedValues;
    const hiddenCount = maxTagCount !== undefined ? Math.max(0, selectedValues.length - maxTagCount) : 0;

    return (
      <div className={className} ref={containerRef}>
        <div
          id={id}
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          tabIndex={disabled ? -1 : 0}
          onClick={handleContainerClick}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className={cn('flex cursor-pointer items-center gap-1.5 rounded-md transition-all duration-200', sizeConfig.wrapper, sizeConfig.text, variantClasses, disabled && 'pointer-events-none')}
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
            {isMultiple &&
              displayTags.map(val => (
                <span key={val} className="inline-flex items-center gap-0.5 rounded bg-gray-200 px-1.5 py-0.5 text-xs text-gray-800 dark:bg-gray-700 dark:text-gray-100">
                  <span className="max-w-[100px] truncate">{getLabel(val)}</span>
                  <button type="button" onClick={e => handleRemoveTag(val, e)} className="cursor-pointer text-gray-500 hover:text-gray-800 dark:hover:text-gray-100">
                    <CloseTag />
                  </button>
                </span>
              ))}
            {isMultiple && hiddenCount > 0 && <span className="text-xs text-gray-500">+{hiddenCount}</span>}

            {showSearch && isOpen ? (
              <input
                ref={inputRef}
                type="text"
                value={searchText}
                onChange={handleSearchChange}
                className="min-w-[60px] flex-1 bg-transparent text-gray-800 outline-none placeholder:text-gray-400 dark:text-gray-100"
                placeholder={hasValue && !isMultiple ? String(getLabel(selectedValues[0])) : placeholder}
                onClick={e => e.stopPropagation()}
              />
            ) : (
              <>
                {!isMultiple && hasValue ? (
                  <span className="truncate text-gray-800 dark:text-gray-100">{getLabel(selectedValues[0])}</span>
                ) : !isMultiple || !hasValue ? (
                  <span className="truncate text-gray-400">{placeholder}</span>
                ) : null}
              </>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1 text-gray-400">
            {loading && <Spinner />}
            {showClearBtn && (
              <button type="button" onClick={handleClear} className="cursor-pointer hover:text-gray-600 dark:hover:text-gray-200" aria-label="Clear">
                <ClearSvg />
              </button>
            )}
            <span className={cn('transition-transform duration-200', isOpen && 'rotate-180')}>
              <ChevronDown />
            </span>
          </div>
        </div>

        <Dropdown anchorRef={containerRef} visible={isOpen} className={dropdownClassName} placement={placement}>
          {filteredOptions.length === 0 ? (
            <div className="px-3 py-4 text-center text-sm text-gray-400">{notFoundContent ?? 'No data'}</div>
          ) : (
            filteredOptions.map((opt: OptionType) => {
              const isSelected = selectedValues.includes(opt.value);
              return (
                <div
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => !opt.disabled && handleSelect(opt.value)}
                  className={cn(
                    'flex cursor-pointer items-center justify-between px-3 py-2 text-sm transition-colors',
                    opt.disabled
                      ? 'cursor-not-allowed text-gray-400'
                      : isSelected
                        ? 'bg-primary-light font-medium text-gray-800 dark:bg-primary/20 dark:text-gray-100'
                        : 'text-gray-800 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-700'
                  )}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && (
                    <span className="text-primary shrink-0">
                      <CheckIcon />
                    </span>
                  )}
                </div>
              );
            })
          )}
        </Dropdown>
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
