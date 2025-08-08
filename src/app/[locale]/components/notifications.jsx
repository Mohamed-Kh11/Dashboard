'use client'

import { useLocale } from "next-intl";
import { useState, useEffect, useRef } from "react";
import { IoNotificationsOutline } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { useTranslations } from "use-intl";

const Notify = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const t = useTranslations('Nav');
  const locale = useLocale();

  // Notifications data stored in state
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      text: t("Your fees were successfully paid"),
      time: t("2 hours ago"),
    },
    {
      id: 2,
      text: t("You passed the Mechanics test"),
      time: t("Yesterday"),
    },
    {
      id: 3,
      text: t("New announcement available"),
      time: t("3 days ago"),
    }
  ]);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Delete notification by ID
  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div ref={dropdownRef} className="relative">
      {/* Notification Icon */}
      <div
        className="cursor-pointer relative"
        onClick={() => setShowDropdown((prev) => !prev)}
      >
        <IoNotificationsOutline size={23} className="text-emerald-600" />
        {notifications.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center select-none">
            {notifications.length}
          </span>
        )}
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
          className={`absolute ${locale === 'en' ? 'right-0' : 'left-0'} mt-3 w-72 max-w-[75vw] bg-white shadow-xl rounded-2xl p-4 z-50 select-none`}
        >
          <h4 className="text-emerald-600 font-semibold mb-2 text-sm">
            {t("Notifications")}
          </h4>

          {notifications.length === 0 ? (
            <p className="text-sm text-gray-500">{t("No notifications")}</p>
          ) : (
            <ul className="space-y-2">
              {notifications.map((item) => (
                <li 
                  key={item.id}
                  className="bg-emerald-50 p-3 rounded-xl hover:bg-emerald-100 transition relative"
                >
                  <button
                    className="absolute top-2 text-gray-400 hover:text-red-500 text-xs"
                    style={locale === 'ar' ? { left: '10px' } : { right: '10px' }}
                    onClick={() => deleteNotification(item.id)}
                  >
                    <IoClose size={20} className="cursor-pointer" />
                  </button>
                  <p  className="text-gray-800 text-sm pr-5">{item.text}</p>
                  <span className="text-[11px] text-gray-400">{item.time}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default Notify;
