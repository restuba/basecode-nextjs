import React, { ReactNode, useState, useCallback, useRef, useEffect } from 'react';

import { createPortal } from 'react-dom';

// Extended interface for our reusable popover
export interface PopoverProps {
  /** Content to be displayed inside the popover */
  content: ReactNode | (() => ReactNode);
  /** Title of the popover */
  title?: ReactNode | (() => ReactNode);
  /** Children element that triggers the popover */
  children: ReactNode;
  /** Whether the popover is visible */
  open?: boolean;
  /** Callback when popover visibility changes */
  onOpenChange?: (open: boolean) => void;
  /** Custom class name for the popover */
  className?: string;
  /** Custom styles for the popover */
  style?: React.CSSProperties;
  /** Whether to show arrow */
  arrow?: boolean;
  /** Placement of the popover */
  placement?: 'top' | 'topLeft' | 'topRight' | 'bottom' | 'bottomLeft' | 'bottomRight' | 'left' | 'leftTop' | 'leftBottom' | 'right' | 'rightTop' | 'rightBottom';
  /** Trigger mode */
  trigger?: 'hover' | 'focus' | 'click' | 'contextMenu';
  /** Mouse enter delay in milliseconds */
  mouseEnterDelay?: number;
  /** Mouse leave delay in milliseconds */
  mouseLeaveDelay?: number;
  /** Z-index of the popover */
  zIndex?: number;
  /** Custom popup container */
  getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
  /** Offset from trigger element */
  offset?: number;
  /** Whether to show popover on mobile */
  mobile?: boolean;
}

/**
 * Reusable Popover Component
 *
 * A flexible popover component built with Tailwind CSS
 * with enhanced TypeScript support and easy maintenance features.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <Popover content="This is a simple popover">
 *   <Button>Hover me</Button>
 * </Popover>
 *
 * // With title and custom placement
 * <Popover
 *   title="Information"
 *   content="Detailed information here"
 *   placement="bottom"
 *   trigger="click"
 * >
 *   <Button>Click me</Button>
 * </Popover>
 *
 * // Controlled popover
 * <Popover
 *   open={isOpen}
 *   onOpenChange={setIsOpen}
 *   content="Controlled content"
 * >
 *   <Button>Toggle me</Button>
 * </Popover>
 * ```
 */
export const Popover: React.FC<PopoverProps> = ({
  children,
  content,
  title,
  open,
  onOpenChange,
  className = '',
  style,
  arrow = true,
  placement = 'top',
  trigger = 'hover',
  mouseEnterDelay = 100,
  mouseLeaveDelay = 100,
  zIndex = 1000,
  getPopupContainer,
  offset = 8,
  mobile = true
}) => {
  // Internal state for uncontrolled usage
  const [internalOpen, setInternalOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [isVisible, setIsVisible] = useState(false);

  // Refs
  const triggerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Determine if component is controlled or uncontrolled
  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open : internalOpen;

  // Handle open change
  const handleOpenChange = useCallback(
    (newOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(newOpen);
      }
      onOpenChange?.(newOpen);
    },
    [isControlled, onOpenChange]
  );

  // Calculate position based on placement
  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();

    // Create temporary div to measure actual content dimensions
    const tempDiv = document.createElement('div');
    tempDiv.className = 'fixed z-50 bg-white border border-gray-200 rounded-lg shadow-lg max-w-sm min-w-48 p-3';
    tempDiv.style.visibility = 'hidden';
    tempDiv.style.position = 'absolute';
    tempDiv.style.top = '-9999px';
    tempDiv.style.left = '-9999px';

    // Add title if exists
    if (title) {
      const titleDiv = document.createElement('div');
      titleDiv.className = 'font-semibold text-gray-900 mb-2 pb-2 border-b border-gray-100';
      titleDiv.textContent = typeof title === 'string' ? title : 'Title';
      tempDiv.appendChild(titleDiv);
    }

    // Add content
    const contentDiv = document.createElement('div');
    contentDiv.className = 'text-gray-700 text-sm';
    if (typeof content === 'string') {
      contentDiv.textContent = content;
    } else {
      // For React elements, we'll use a reasonable estimate
      contentDiv.style.width = '200px';
      contentDiv.style.height = '120px';
    }
    tempDiv.appendChild(contentDiv);

    // Add to DOM temporarily to measure
    document.body.appendChild(tempDiv);
    const popoverRect = tempDiv.getBoundingClientRect();
    document.body.removeChild(tempDiv);

    // Use actual measured dimensions
    const actualWidth = popoverRect.width;
    const actualHeight = popoverRect.height;

    let top = 0;
    let left = 0;

    switch (placement) {
      case 'top':
        // Center horizontally, above trigger
        top = triggerRect.top - actualHeight - offset;
        left = triggerRect.left + triggerRect.width / 2 - actualWidth / 2;
        break;
      case 'topLeft':
        // Left edge aligned, above trigger
        top = triggerRect.top - actualHeight - offset;
        left = triggerRect.left;
        break;
      case 'topRight':
        // Right edge aligned, above trigger
        top = triggerRect.top - actualHeight - offset;
        left = triggerRect.right - actualWidth;
        break;
      case 'bottom':
        // Center horizontally, below trigger
        top = triggerRect.bottom + offset;
        left = triggerRect.left + triggerRect.width / 2 - actualWidth / 2;
        break;
      case 'bottomLeft':
        // Left edge aligned, below trigger
        top = triggerRect.bottom + offset;
        left = triggerRect.left;
        break;
      case 'bottomRight':
        // Right edge aligned, below trigger
        top = triggerRect.bottom + offset;
        left = triggerRect.right - actualWidth;
        break;
      case 'left':
        // Center vertically, left of trigger
        top = triggerRect.top + triggerRect.height / 2 - actualHeight / 2;
        left = triggerRect.left - actualWidth - offset;
        break;
      case 'leftTop':
        // Top edge aligned, left of trigger
        top = triggerRect.top;
        left = triggerRect.left - actualWidth - offset;
        break;
      case 'leftBottom':
        // Bottom edge aligned, left of trigger
        top = triggerRect.bottom - actualHeight;
        left = triggerRect.left - actualWidth - offset;
        break;
      case 'right':
        // Center vertically, right of trigger
        top = triggerRect.top + triggerRect.height / 2 - actualHeight / 2;
        left = triggerRect.right + offset;
        break;
      case 'rightTop':
        // Top edge aligned, right of trigger
        top = triggerRect.top;
        left = triggerRect.right + offset;
        break;
      case 'rightBottom':
        // Bottom edge aligned, right of trigger
        top = triggerRect.bottom - actualHeight;
        left = triggerRect.right + offset;
        break;
    }

    // Ensure popover stays within viewport
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    if (left < 0) left = 8;
    if (left + actualWidth > viewportWidth) left = viewportWidth - actualWidth - 8;
    if (top < 0) top = 8;
    if (top + actualHeight > viewportHeight) top = viewportHeight - actualHeight - 8;

    setPosition({ top, left });
  }, [placement, offset, title, content]);

  // Event handlers
  const handleMouseEnter = useCallback(() => {
    if (trigger === 'hover') {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        handleOpenChange(true);
        setIsVisible(true);
      }, mouseEnterDelay);
    }
  }, [trigger, mouseEnterDelay, handleOpenChange]);

  const handleMouseLeave = useCallback(() => {
    if (trigger === 'hover') {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        handleOpenChange(false);
        setIsVisible(false);
      }, mouseLeaveDelay);
    }
  }, [trigger, mouseLeaveDelay, handleOpenChange]);

  const handleClick = useCallback(() => {
    if (trigger === 'click') {
      const newOpen = !currentOpen;
      handleOpenChange(newOpen);
      setIsVisible(newOpen);
    }
  }, [trigger, currentOpen, handleOpenChange]);

  const handleFocus = useCallback(() => {
    if (trigger === 'focus') {
      handleOpenChange(true);
      setIsVisible(true);
    }
  }, [trigger, handleOpenChange]);

  const handleBlur = useCallback(() => {
    if (trigger === 'focus') {
      handleOpenChange(false);
      setIsVisible(false);
    }
  }, [trigger, handleOpenChange]);

  const handleContextMenu = useCallback(
    (e: React.MouseEvent) => {
      if (trigger === 'contextMenu') {
        e.preventDefault();
        handleOpenChange(true);
        setIsVisible(true);
      }
    },
    [trigger, handleOpenChange]
  );

  // Effects
  useEffect(() => {
    if (currentOpen) {
      calculatePosition();
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [currentOpen, calculatePosition]);

  useEffect(() => {
    const handleResize = () => {
      if (currentOpen) {
        calculatePosition();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [currentOpen, calculatePosition]);

  // Get popup container
  const getContainer = () => {
    if (getPopupContainer && triggerRef.current) {
      return getPopupContainer(triggerRef.current);
    }
    return document.body;
  };

  // Render content
  const renderContent = () => {
    if (typeof content === 'function') {
      return content();
    }
    return content;
  };

  // Render title
  const renderTitle = () => {
    if (!title) return null;
    if (typeof title === 'function') {
      return title();
    }
    return title;
  };

  // Build class names
  const popoverClasses = [
    'fixed z-50 bg-white border border-gray-200 rounded-lg shadow-lg',
    'max-w-sm min-w-48 p-3',
    'transition-all duration-200 ease-in-out',
    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const arrowClasses = ['absolute w-3 h-3 bg-white border border-gray-200', 'transform rotate-45'].join(' ');

  const getArrowPosition = () => {
    switch (placement) {
      case 'top':
        // Center arrow horizontally with trigger
        return {
          top: '100%',
          left: '50%',
          transform: 'translateX(-50%) translateY(-50%)',
          borderTop: 'none',
          borderLeft: 'none'
        };
      case 'topLeft':
        // Arrow at left edge, aligned with trigger left
        return {
          top: '100%',
          left: '20px',
          transform: 'translateY(-50%)',
          borderTop: 'none',
          borderLeft: 'none'
        };
      case 'topRight':
        // Arrow at right edge, aligned with trigger right
        return {
          top: '100%',
          right: '20px',
          transform: 'translateY(-50%)',
          borderTop: 'none',
          borderRight: 'none'
        };
      case 'bottom':
        // Center arrow horizontally with trigger
        return {
          bottom: '100%',
          left: '50%',
          transform: 'translateX(-50%) translateY(50%)',
          borderBottom: 'none',
          borderRight: 'none'
        };
      case 'bottomLeft':
        // Arrow at left edge, aligned with trigger left
        return {
          bottom: '100%',
          left: '20px',
          transform: 'translateY(50%)',
          borderBottom: 'none',
          borderLeft: 'none'
        };
      case 'bottomRight':
        // Arrow at right edge, aligned with trigger right
        return {
          bottom: '100%',
          right: '20px',
          transform: 'translateY(50%)',
          borderBottom: 'none',
          borderRight: 'none'
        };
      case 'left':
        // Center arrow vertically with trigger
        return {
          left: '100%',
          top: '50%',
          transform: 'translateX(-50%) translateY(-50%)',
          borderLeft: 'none',
          borderBottom: 'none'
        };
      case 'leftTop':
        // Arrow at top edge, aligned with trigger top
        return {
          left: '100%',
          top: '20px',
          transform: 'translateX(-50%)',
          borderLeft: 'none',
          borderTop: 'none'
        };
      case 'leftBottom':
        // Arrow at bottom edge, aligned with trigger bottom
        return {
          left: '100%',
          bottom: '20px',
          transform: 'translateX(-50%)',
          borderLeft: 'none',
          borderBottom: 'none'
        };
      case 'right':
        // Center arrow vertically with trigger
        return {
          right: '100%',
          top: '50%',
          transform: 'translateX(50%) translateY(-50%)',
          borderRight: 'none',
          borderTop: 'none'
        };
      case 'rightTop':
        // Arrow at top edge, aligned with trigger top
        return {
          right: '100%',
          top: '20px',
          transform: 'translateX(50%)',
          borderRight: 'none',
          borderTop: 'none'
        };
      case 'rightBottom':
        // Arrow at bottom edge, aligned with trigger bottom
        return {
          right: '100%',
          bottom: '20px',
          transform: 'translateX(50%)',
          borderRight: 'none',
          borderBottom: 'none'
        };
      default:
        return {};
    }
  };

  // Don't render on mobile if mobile prop is false
  if (!mobile && typeof window !== 'undefined' && window.innerWidth < 768) {
    return <div ref={triggerRef}>{children}</div>;
  }

  return (
    <>
      <div
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onContextMenu={handleContextMenu}
        className="grid"
      >
        {children}
      </div>

      {currentOpen &&
        createPortal(
          <div
            ref={popoverRef}
            className={popoverClasses}
            style={{
              top: position.top,
              left: position.left,
              zIndex,
              ...style
            }}
          >
            {arrow && <div className={arrowClasses} style={getArrowPosition()} />}

            {renderTitle() && <div className="font-semibold text-gray-900 mb-2 pb-2 border-b border-gray-100">{renderTitle()}</div>}

            <div className="text-gray-700 text-sm">{renderContent()}</div>
          </div>,
          getContainer()
        )}
    </>
  );
};

// Export the component as default
export default Popover;
