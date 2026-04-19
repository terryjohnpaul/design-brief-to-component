// NotificationBell.tsx
// Brief: Nav notification bell with unread badge, dropdown list, and mark-all-read

import React, { useState, useRef, useEffect } from 'react';

interface Notification {
  id: string;
  title: string;
  timestamp: string;
  read: boolean;
}

interface NotificationBellProps {
  notifications?: Notification[];
  onMarkAllRead?: () => void;
  onNotificationClick?: (id: string) => void;
}

const defaultNotifications: Notification[] = [
  { id: '1', title: 'Your export is ready to download', timestamp: '2 min ago', read: false },
  { id: '2', title: 'Jordan left a comment on your design', timestamp: '14 min ago', read: false },
  { id: '3', title: 'Team plan renewal in 3 days', timestamp: '1 hr ago', read: true },
];

export function NotificationBell({
  notifications = defaultNotifications,
  onMarkAllRead,
  onNotificationClick,
}: NotificationBellProps) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(notifications);
  const containerRef = useRef<HTMLDivElement>(null);

  const unreadCount = items.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    onMarkAllRead?.();
  };

  const handleNotificationClick = (id: string) => {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    onNotificationClick?.(id);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Bell button */}
      <button
        type="button"
        aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((prev) => !prev)}
        className="
          relative flex h-9 w-9 items-center justify-center rounded-lg
          text-gray-500
          hover:bg-gray-100 hover:text-gray-700
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
          transition-colors duration-150
        "
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>

        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"
          />
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div
          role="dialog"
          aria-label="Notifications"
          className="
            absolute right-0 mt-2 w-80 rounded-xl border border-gray-200
            bg-white shadow-lg
            focus:outline-none
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
            <span className="text-sm font-medium text-gray-900">Notifications</span>
            {unreadCount > 0 && (
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-600">
                {unreadCount} new
              </span>
            )}
          </div>

          {/* List */}
          <ul role="list" className="max-h-72 divide-y divide-gray-50 overflow-y-auto">
            {items.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-gray-400">
                No notifications
              </li>
            ) : (
              items.map((notification) => (
                <li key={notification.id}>
                  <button
                    type="button"
                    onClick={() => handleNotificationClick(notification.id)}
                    className="
                      flex w-full items-start gap-3 px-4 py-3 text-left
                      hover:bg-gray-50
                      focus-visible:outline-none focus-visible:bg-gray-50
                      transition-colors duration-100
                    "
                  >
                    {/* Unread dot */}
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full transition-colors ${
                        notification.read ? 'bg-transparent' : 'bg-indigo-500'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className={`text-sm leading-snug ${
                        notification.read ? 'text-gray-500' : 'font-medium text-gray-900'
                      }`}>
                        {notification.title}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-400">{notification.timestamp}</p>
                    </div>
                  </button>
                </li>
              ))
            )}
          </ul>

          {/* Footer */}
          {unreadCount > 0 && (
            <div className="border-t border-gray-100 px-4 py-3">
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="
                  w-full rounded-lg py-1.5 text-sm text-gray-500
                  hover:bg-gray-50 hover:text-gray-700
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
                  transition-colors duration-150
                "
              >
                Mark all as read
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default NotificationBell;

/*
  UX RATIONALE
  ─────────────────────────────────────────────────────────────────────────────
  Decision                              Reason
  ─────────────────────────────────────────────────────────────────────────────
  aria-label counts unread              Screen readers announce bell state
  aria-expanded on trigger              Communicates dropdown open/close state
  role="dialog" on dropdown             Screen readers announce overlay context
  Click-outside + Escape closes         Standard dismissal patterns for dropdowns
  Unread dot hides when all read        Reduces noise; no empty badge state
  Font weight distinguishes read/unread Visual hierarchy without colour alone
  max-h-72 + overflow-y-auto            Prevents dropdown overflowing viewport
  ring-2 ring-white on badge            Separates dot from button background
  Footer only shown when unread > 0     CTA is meaningless when nothing to clear
  [assumed: indigo as accent]           Brief said "SaaS dashboard", not a brand
  ─────────────────────────────────────────────────────────────────────────────

  ACCESSIBILITY NOTES
  - Bell button aria-label dynamically includes unread count
  - Full keyboard support: Tab to bell, Enter/Space to open, Tab through items,
    Escape to close
  - Unread state communicated via font weight + dot — not colour alone
  - Dropdown uses role="dialog" so screen readers announce it as an overlay
  - All interactive elements have focus-visible rings
*/
