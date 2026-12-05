import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import { FiMenu, FiBell, FiLogOut } from "react-icons/fi";
import { Trash2 } from "lucide-react";

import { useAuthStore } from "../store/auth.store";
import { useLogout } from "@/hooks/useAuth";
import { SERVER_SIDR_API } from "@/config";
import { useMyDocuments } from "@/hooks/useUploadDocuments";
import {
  useMyNotifications,
  useUnreadCount,
  useMarkRead,
  useMarkAllRead,
  useDeleteNotification,
  useDeleteAllNotifications,
} from "@/hooks/useNotification";

type TopbarProps = {
  onMenuClick: () => void;
};

const Topbar = ({ onMenuClick }: TopbarProps) => {
  const user = useAuthStore((s) => s.user);
  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  const [open, setOpen] = useState(false);
  const { data: documents } = useMyDocuments();
  const { data: notifications } = useMyNotifications();
  const { data: unread = 0 } = useUnreadCount();
  const { mutate: readOne } = useMarkRead();
  const { mutate: readAll } = useMarkAllRead();
  const { mutate: deleteOne } = useDeleteNotification();
  const { mutate: deleteAll } = useDeleteAllNotifications();

  const profilePhoto = documents?.find(
    (doc: any) => doc.type === "PROFILE_PHOTO",
  );
  const profilePhotoUrl = profilePhoto?.file
    ? `${SERVER_SIDR_API}/${profilePhoto.file}`
    : "/profile.avif";

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const prevCount = useRef<number>(0);

  useEffect(() => {
    audioRef.current = new Audio("/sounds/notify.wav");
  }, []);

  useEffect(() => {
    if (unread > prevCount.current) {
      audioRef.current?.play().catch(() => {});
    }
    prevCount.current = unread;
  }, [unread]);

  return (
    <>
      <nav className="w-full h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden h-9 w-9 rounded-lg flex items-center justify-center border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <FiMenu size={18} />
          </button>
          <div className="flex flex-col">
            <span className="text-[11px] font-medium text-slate-400 leading-none mb-1">
              Signed in as
            </span>
            <h1 className="font-semibold text-slate-900 text-sm leading-none">
              {user?.fullName}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(true)}
            aria-label="Notifications"
            className={`
              relative h-10 w-10 rounded-lg flex items-center justify-center border transition-colors cursor-pointer
              ${
                unread > 0
                  ? "bg-blue-50 border-blue-200 text-blue-600"
                  : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
              }
            `}
          >
            <FiBell size={19} />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-semibold min-w-4.5 h-4.5 px-1 flex items-center justify-center rounded-full border-2 border-white">
                {unread}
              </span>
            )}
          </button>

          <button
            onClick={() => logout()}
            disabled={isLoggingOut}
            className="h-10 w-10 rounded-lg flex items-center justify-center border border-slate-200 text-slate-500 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            title="Sign out"
          >
            <FiLogOut size={18} />
          </button>

          <div className="w-px h-6 bg-slate-200 mx-1 hidden sm:block" />

          <Link
            to="/profile"
            className="hidden sm:flex items-center gap-3 pl-2 pr-1 py-1 rounded-lg hover:bg-slate-50 transition-colors group"
          >
            <div className="text-right flex flex-col">
              <span className="text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                My Profile
              </span>
              <span className="text-[11px] text-slate-400">Account & settings</span>
            </div>
            <div className="h-9 w-9 rounded-full border border-slate-200 overflow-hidden group-hover:border-blue-400 transition-all">
              <img
                src={profilePhotoUrl}
                alt="Avatar"
                className="h-full w-full object-cover"
              />
            </div>
          </Link>
        </div>
      </nav>

      {open &&
        createPortal(
          <>
            <div
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-9998"
            />

            <div
              className="
              fixed top-0 right-0 lg:top-16 lg:right-8
              w-full lg:w-96 h-full lg:h-[calc(100vh-80px)]
              bg-white shadow-2xl z-9999 flex flex-col
              animate-in slide-in-from-right duration-300
              lg:border lg:border-slate-200 lg:rounded-xl lg:max-h-150
            "
            >
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900 text-sm">
                    Notifications
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {unread > 0 ? `${unread} unread` : "You're all caught up"}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => readAll()}
                    className="text-xs font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    Mark all read
                  </button>
                  <button
                    onClick={() => deleteAll()}
                    className="text-xs font-medium text-rose-500 hover:text-rose-600 cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {notifications?.map((n: any) => (
                  <div
                    key={n.id}
                    className={`
                      group px-5 py-4 border-b border-slate-50 transition-colors flex gap-3
                      ${!n.read ? "bg-blue-50/40 border-l-2 border-l-blue-600" : "hover:bg-slate-50"}
                    `}
                  >
                    <div
                      onClick={() => readOne(n.id)}
                      className="flex-1 cursor-pointer"
                    >
                      <div
                        className={`text-sm ${!n.read ? "font-semibold text-slate-900" : "text-slate-600"}`}
                      >
                        {n.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {n.message}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-2">
                        {new Date(n.createdAt).toLocaleString([], {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </div>
                    </div>

                    <button
                      onClick={() => deleteOne(n.id)}
                      aria-label="Delete notification"
                      className="text-slate-300 hover:text-rose-500 self-start transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}

                {(!notifications || notifications.length === 0) && (
                  <div className="flex-1 flex flex-col items-center justify-center p-10 text-slate-300">
                    <FiBell size={36} className="mb-2 opacity-30" />
                    <p className="text-xs font-medium text-slate-400">
                      All caught up
                    </p>
                  </div>
                )}
              </div>

              <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/60 lg:hidden">
                <button
                  onClick={() => setOpen(false)}
                  className="w-full py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </>,
          document.body,
        )}
    </>
  );
};

export default Topbar;
