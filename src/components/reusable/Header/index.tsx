'use client';

import React, { useEffect, useRef, useState } from 'react';

import { createPortal } from 'react-dom';

import Badge from '@components/reusable/Badge';
import Button from '@components/reusable/Button';
import { BellIcon, ChevronDownIcon, LogoutIcon, MenuIcon, ProfileIcon, SettingsIcon } from '@components/reusable/Icons';
import { useTheme } from '@contexts/ThemeContext';
import cn from '@helpers/cn';

interface HeaderProps {
  sidebarExpanded: boolean;
  onMenuClick: () => void;
  isMobile: boolean;
}

const Header: React.FC<HeaderProps> = ({ sidebarExpanded, onMenuClick, isMobile }) => {
  const profileRef = useRef<HTMLButtonElement>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const userName = 'Admin';
  const userRole = 'Dashboard';
  const initials = userName
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <header className="flex h-[64px] shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4 md:px-6 dark:border-gray-800 dark:bg-gray-900">
      {/* Left */}
      <div className="flex items-center gap-2.5">
        {isMobile && (
          <button
            type="button"
            onClick={onMenuClick}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>
        )}
        <span className="text-[15px] font-semibold tracking-[0.15em] text-[#2C4F7C] dark:text-gray-100">APP</span>
        {!sidebarExpanded && !isMobile && (
          <>
            <div className="h-5 w-px bg-gray-200 dark:bg-gray-700" />
            <span className="text-[13px] text-gray-500 dark:text-gray-400">v1.0.0</span>
          </>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Theme toggle (preserved from app) */}
        <button
          onClick={toggleTheme}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M17.4547 11.97L18.1799 12.1611C18.265 11.8383 18.1265 11.4982 17.8401 11.3266C17.5538 11.1551 17.1885 11.1934 16.944 11.4207L17.4547 11.97ZM8.0306 2.5459L8.57989 3.05657C8.80718 2.81209 8.84554 2.44682 8.67398 2.16046C8.50243 1.8741 8.16227 1.73559 7.83948 1.82066L8.0306 2.5459ZM12.9154 13.0035C9.64678 13.0035 6.99707 10.3538 6.99707 7.08524H5.49707C5.49707 11.1823 8.81835 14.5035 12.9154 14.5035V13.0035ZM16.944 11.4207C15.8869 12.4035 14.4721 13.0035 12.9154 13.0035V14.5035C14.8657 14.5035 16.6418 13.7499 17.9654 12.5193L16.944 11.4207ZM16.7295 11.7789C15.9437 14.7607 13.2277 16.9586 10.0003 16.9586V18.4586C13.9257 18.4586 17.2249 15.7853 18.1799 12.1611L16.7295 11.7789ZM10.0003 16.9586C6.15734 16.9586 3.04199 13.8433 3.04199 10.0003H1.54199C1.54199 14.6717 5.32892 18.4586 10.0003 18.4586V16.9586ZM3.04199 10.0003C3.04199 6.77289 5.23988 4.05695 8.22173 3.27114L7.83948 1.82066C4.21532 2.77574 1.54199 6.07486 1.54199 10.0003H3.04199ZM6.99707 7.08524C6.99707 5.52854 7.5971 4.11366 8.57989 3.05657L7.48132 2.03522C6.25073 3.35885 5.49707 5.13487 5.49707 7.08524H6.99707Z"
                fill="currentColor"
              />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M9.99998 1.5415C10.4142 1.5415 10.75 1.87729 10.75 2.2915V3.5415C10.75 3.95572 10.4142 4.2915 9.99998 4.2915C9.58577 4.2915 9.24998 3.95572 9.24998 3.5415V2.2915C9.24998 1.87729 9.58577 1.5415 9.99998 1.5415ZM10.0009 6.79327C8.22978 6.79327 6.79402 8.22904 6.79402 10.0001C6.79402 11.7712 8.22978 13.207 10.0009 13.207C11.772 13.207 13.2078 11.7712 13.2078 10.0001C13.2078 8.22904 11.772 6.79327 10.0009 6.79327ZM5.29402 10.0001C5.29402 7.40061 7.40135 5.29327 10.0009 5.29327C12.6004 5.29327 14.7078 7.40061 14.7078 10.0001C14.7078 12.5997 12.6004 14.707 10.0009 14.707C7.40135 14.707 5.29402 12.5997 5.29402 10.0001Z"
                fill="currentColor"
              />
            </svg>
          )}
        </button>

        <Badge count={3} color="primary" size="small" offset={[-4, 4]}>
          <Button size="small" variant="text" icon={<BellIcon />} />
        </Badge>

        <div className="mx-1 h-6 w-px bg-gray-200 dark:bg-gray-700" />

        <button
          ref={profileRef}
          type="button"
          onClick={() => setDropdownOpen(p => !p)}
          className={cn('flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors', dropdownOpen ? 'bg-gray-100 dark:bg-gray-800' : 'hover:bg-gray-50 dark:hover:bg-gray-800')}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-[#2C4F7C] to-[#1E3A5F] text-[11px] font-bold text-white">{initials}</div>
          <div className="hidden text-left sm:block">
            <p className="text-[13px] leading-tight font-semibold text-gray-800 dark:text-gray-100">{userName}</p>
            <p className="text-[11px] leading-tight text-gray-400">{userRole}</p>
          </div>
          <span className={cn('text-gray-400 transition-transform duration-200', dropdownOpen && 'rotate-180')}>
            <ChevronDownIcon />
          </span>
        </button>

        <ProfileDropdown anchorRef={profileRef} visible={dropdownOpen} onClose={() => setDropdownOpen(false)} userName={userName} userRole={userRole} />
      </div>
    </header>
  );
};

function ProfileDropdown({
  anchorRef,
  visible,
  onClose,
  userName,
  userRole
}: {
  anchorRef: React.RefObject<HTMLButtonElement | null>;
  visible: boolean;
  onClose: () => void;
  userName: string;
  userRole: string;
}) {
  const [pos, setPos] = useState({ top: 0, right: 0 });

  useEffect(() => {
    if (!visible || !anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    setPos({ top: rect.bottom + 8, right: window.innerWidth - rect.right });
  }, [anchorRef, visible]);

  useEffect(() => {
    if (!visible) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [visible, onClose]);

  if (!visible || typeof document === 'undefined') return null;

  return createPortal(
    <>
      <div className="fixed inset-0 z-[9998]" onClick={onClose} />
      <div
        className="animate-pop-in fixed z-9999 w-[220px] overflow-hidden rounded-xl border border-gray-100 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-800"
        style={{ top: pos.top, right: pos.right }}
      >
        <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-700">
          <p className="text-[13px] font-semibold text-gray-900 dark:text-gray-100">{userName}</p>
          <p className="text-[11px] text-gray-400">{userRole}</p>
        </div>

        <div className="py-1">
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-full cursor-pointer items-center gap-2.5 px-4 text-[13px] text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            <ProfileIcon />
            My Profile
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-full cursor-pointer items-center gap-2.5 px-4 text-[13px] text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            <SettingsIcon />
            Settings
          </button>
        </div>

        <div className="border-t border-gray-100 py-1 dark:border-gray-700">
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-full cursor-pointer items-center gap-2.5 px-4 text-[13px] text-error-500 transition-colors hover:bg-error-50 dark:text-error-400 dark:hover:bg-error-500/10"
          >
            <LogoutIcon />
            Log out
          </button>
        </div>
      </div>
    </>,
    document.body
  );
}

export default Header;
