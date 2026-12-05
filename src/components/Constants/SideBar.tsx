import { JSX, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  FiHome,
  FiUsers,
  FiCalendar,
  FiClock,
  FiLayers,
  FiChevronLeft,
  FiChevronRight,
  FiSettings,
  FiBarChart2,
  FiLogOut,
  FiX,
} from "react-icons/fi";
import { LuLetterText } from "react-icons/lu";
import { TbTemplateFilled } from "react-icons/tb";
import { HiDocument, HiMiniUsers } from "react-icons/hi2";
import { FaRegCalendarCheck } from "react-icons/fa";
import { CiUser } from "react-icons/ci";
import { Link, useRouterState } from "@tanstack/react-router";
import { useAuthStore } from "@/components/store/auth.store";
import { useSelfEmpDetails } from "@/hooks/useEmp";
import { useLogout } from "@/hooks/useAuth";
import { IoIosWallet } from "react-icons/io";
import { SiGoogletasks } from "react-icons/si";
import { FaUsersGear } from "react-icons/fa6";
import { MdOutlineSummarize } from "react-icons/md";
import { useMyDocuments } from "@/hooks/useUploadDocuments";
import { SERVER_SIDR_API } from "@/config";

type Role = "SUPER_ADMIN" | "ADMIN" | "HR" | "MANAGER" | "EMPLOYEE";

type SideBarProps = {
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
};

type MenuGroup =
  | "Overview"
  | "Workforce"
  | "Time & Leave"
  | "Work"
  | "Finance"
  | "Documents"
  | "System";

type MenuItem = {
  label: string;
  icon: JSX.Element;
  to: string;
  roles: Role[];
  group: MenuGroup;
};

const isItemActive = (pathname: string, to: string) =>
  to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

const GROUP_ORDER: MenuGroup[] = [
  "Overview",
  "Workforce",
  "Time & Leave",
  "Work",
  "Finance",
  "Documents",
  "System",
];

const SideBar = ({ mobileOpen, setMobileOpen }: SideBarProps) => {
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("hrspace-sidebar-collapsed") === "1";
  });
  const [tooltip, setTooltip] = useState<{
    label: string;
    top: number;
    left: number;
  } | null>(null);
  const { mutate: logout } = useLogout();
  const storedUser = useAuthStore((s) => s.user);
  const { data: documents } = useMyDocuments();
  const profilePhoto = documents?.find(
    (doc: any) => doc.type === "PROFILE_PHOTO",
  );
  const profilePhotoUrl = profilePhoto?.file
    ? `${SERVER_SIDR_API}/${profilePhoto.file}`
    : "/profile.avif";

  const userRoles: Role[] = useMemo(() => {
    if (!storedUser || !Array.isArray(storedUser.roles)) return [];
    return storedUser.roles.map((role: string) => role.toUpperCase() as Role);
  }, [storedUser]);

  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  const { data } = useSelfEmpDetails();
  const mngId = data?.employee?.id;

  const menu: MenuItem[] = [
    {
      label: "Dashboard",
      icon: <FiHome />,
      to: "/",
      roles: ["SUPER_ADMIN", "ADMIN", "HR", "MANAGER", "EMPLOYEE"],
      group: "Overview",
    },
    {
      label: "Employees",
      icon: <FiUsers />,
      to: "/employees/list",
      roles: ["SUPER_ADMIN", "ADMIN", "HR", "MANAGER"],
      group: "Workforce",
    },
    ...(mngId
      ? [
          {
            label: "My Team",
            icon: <FiLayers />,
            to: `/my-team/${mngId}`,
            roles: ["MANAGER"],
            group: "Workforce",
          } as MenuItem,
        ]
      : []),
    {
      label: "Self Employee",
      icon: <HiMiniUsers />,
      to: "/self-employee",
      roles: ["EMPLOYEE", "MANAGER", "HR", "ADMIN"],
      group: "Workforce",
    },
    {
      label: "Users",
      icon: <CiUser />,
      to: "/userlist",
      roles: ["SUPER_ADMIN", "ADMIN", "HR"],
      group: "Workforce",
    },
    {
      label: "Role",
      icon: <FaUsersGear />,
      to: "/role",
      roles: ["SUPER_ADMIN", "ADMIN", "HR"],
      group: "Workforce",
    },
    {
      label: "Attendance",
      icon: <FiClock />,
      to: "/attendance",
      roles: ["SUPER_ADMIN", "ADMIN", "HR", "MANAGER", "EMPLOYEE"],
      group: "Time & Leave",
    },
    {
      label: "Leaves",
      icon: <FaRegCalendarCheck />,
      to: "/leaves-managements",
      roles: ["SUPER_ADMIN", "ADMIN", "HR", "MANAGER", "EMPLOYEE"],
      group: "Time & Leave",
    },
    {
      label: "Holidays",
      icon: <FiCalendar />,
      to: "/holiday-list",
      roles: ["SUPER_ADMIN", "ADMIN", "HR", "MANAGER", "EMPLOYEE"],
      group: "Time & Leave",
    },
    {
      label: "Monthly Summary",
      icon: <MdOutlineSummarize />,
      to: "/monthly-summary",
      roles: ["SUPER_ADMIN", "ADMIN", "HR"],
      group: "Time & Leave",
    },
    {
      label: "Task",
      icon: <SiGoogletasks />,
      to: "/task-managements",
      roles: ["SUPER_ADMIN", "ADMIN", "HR", "MANAGER", "EMPLOYEE"],
      group: "Work",
    },
    {
      label: "Reports",
      icon: <FiBarChart2 />,
      to: "/reports",
      roles: ["SUPER_ADMIN", "ADMIN", "HR", "MANAGER"],
      group: "Work",
    },
    {
      label: "Payroll",
      icon: <FiLayers />,
      to: "/payroll-managements",
      roles: ["SUPER_ADMIN", "ADMIN"],
      group: "Finance",
    },
    {
      label: "Salary Structure",
      icon: <IoIosWallet />,
      to: "/salary-structure",
      roles: ["EMPLOYEE", "MANAGER", "HR", "ADMIN"],
      group: "Finance",
    },
    {
      label: "Templates",
      icon: <TbTemplateFilled />,
      to: "/templates-managements",
      roles: ["SUPER_ADMIN", "ADMIN", "HR"],
      group: "Documents",
    },
    {
      label: "Letters",
      icon: <LuLetterText />,
      to: "/letters-managements",
      roles: ["SUPER_ADMIN", "ADMIN", "HR"],
      group: "Documents",
    },
    {
      label: "Document",
      icon: <HiDocument />,
      to: "/documents",
      roles: ["SUPER_ADMIN", "ADMIN", "HR", "MANAGER", "EMPLOYEE"],
      group: "Documents",
    },
    {
      label: "Settings",
      icon: <FiSettings />,
      to: "/settings",
      roles: ["SUPER_ADMIN", "ADMIN", "HR", "MANAGER", "EMPLOYEE"],
      group: "System",
    },
    {
      label: "Logs",
      icon: <FaUsersGear />,
      to: "/logs-managements",
      roles: ["SUPER_ADMIN", "ADMIN"],
      group: "System",
    },
  ];

  const filteredMenu = useMemo(() => {
    if (userRoles.length === 0) return [];
    return menu.filter((item) => {
      if (
        item.label === "Payroll" &&
        userRoles.includes("HR") &&
        !userRoles.includes("SUPER_ADMIN") &&
        !userRoles.includes("ADMIN")
      )
        return false;
      return item.roles.some((role) => userRoles.includes(role));
    });
  }, [userRoles, mngId]);

  const groupedMenu = useMemo(() => {
    return GROUP_ORDER.map((group) => ({
      group,
      items: filteredMenu.filter((item) => item.group === group),
    })).filter((section) => section.items.length > 0);
  }, [filteredMenu]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
  }, [mobileOpen]);

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem("hrspace-sidebar-collapsed", next ? "1" : "0");
      return next;
    });
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-50 flex flex-col
          bg-white border-r border-slate-200
          transition-all duration-300 ease-in-out
          ${collapsed ? "w-20" : "w-64"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0 lg:relative"}
        `}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-slate-100">
          {!collapsed && (
            <Link to="/" className="flex items-center gap-2">
              <img src="/favicon.svg" alt="" className="w-8 h-8" />
              <span className="font-bold text-slate-900 text-base">
                HR Space
              </span>
            </Link>
          )}
          <button
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`hidden lg:flex p-1.5 rounded-md hover:bg-slate-100 text-slate-400 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 ${collapsed ? "mx-auto" : ""}`}
          >
            {collapsed ? (
              <FiChevronRight size={18} />
            ) : (
              <FiChevronLeft size={18} />
            )}
          </button>

          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="lg:hidden flex items-center justify-center h-8 w-8 rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <FiX size={18} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 px-3 custom-scrollbar">
          {userRoles.length === 0 ? (
            <div className="space-y-2 px-2">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-10 bg-slate-100 animate-pulse rounded-lg"
                />
              ))}
            </div>
          ) : (
            groupedMenu.map((section, sectionIndex) => (
              <div
                key={section.group}
                className={sectionIndex > 0 ? "mt-5" : undefined}
              >
                {!collapsed && (
                  <p className="px-3 mb-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                    {section.group}
                  </p>
                )}
                {collapsed && sectionIndex > 0 && (
                  <div className="mx-3 mb-2 border-t border-slate-100" />
                )}

                {section.items.map((item) => {
                  const isActive = isItemActive(pathname, item.to);
                  return (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      onMouseEnter={(e) => {
                        if (!collapsed) return;
                        const rect = e.currentTarget.getBoundingClientRect();
                        setTooltip({
                          label: item.label,
                          top: rect.top + rect.height / 2,
                          left: rect.right + 12,
                        });
                      }}
                      onMouseLeave={() => setTooltip(null)}
                      onFocus={(e) => {
                        if (!collapsed) return;
                        const rect = e.currentTarget.getBoundingClientRect();
                        setTooltip({
                          label: item.label,
                          top: rect.top + rect.height / 2,
                          left: rect.right + 12,
                        });
                      }}
                      onBlur={() => setTooltip(null)}
                      aria-label={item.label}
                      aria-current={isActive ? "page" : undefined}
                      className={`
                        group flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5
                        transition-colors duration-150 relative
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40
                        ${
                          isActive
                            ? "bg-blue-50 text-blue-700"
                            : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                        }
                      `}
                    >
                      {isActive && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-600 rounded-r-full" />
                      )}

                      <span
                        className={`text-xl shrink-0 ${isActive ? "text-blue-600" : "group-hover:text-slate-700"}`}
                      >
                        {item.icon}
                      </span>

                      {!collapsed && (
                        <span
                          className={`text-[13px] truncate ${isActive ? "font-semibold" : "font-medium"}`}
                        >
                          {item.label}
                        </span>
                      )}

                    </Link>
                  );
                })}
              </div>
            ))
          )}
        </nav>

        {!collapsed && (
          <div className="flex items-center gap-2 p-3 border-t border-slate-100 bg-slate-50/60">
            <Link
              to="/profile"
              className="group flex items-center gap-3 px-2 flex-1 min-w-0 rounded-lg py-1.5 hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              <div className="h-9 w-9 rounded-full border border-slate-200 overflow-hidden group-hover:border-blue-400 transition-all shrink-0">
                <img
                  src={profilePhotoUrl}
                  alt="Avatar"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-slate-800 truncate">
                  {storedUser?.fullName}
                </p>
                <p className="text-[11px] text-slate-400 truncate capitalize">
                  {userRoles[0]?.toLowerCase().replace("_", " ")}
                </p>
              </div>
            </Link>
            <button
              onClick={() => logout()}
              aria-label="Log out"
              title="Log out"
              className="shrink-0 h-8 w-8 flex items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
            >
              <FiLogOut size={16} />
            </button>
          </div>
        )}
      </aside>

      {collapsed &&
        tooltip &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="tooltip"
            style={{ top: tooltip.top, left: tooltip.left }}
            className="pointer-events-none fixed -translate-y-1/2 z-[100] bg-slate-900 text-white text-xs font-medium px-2.5 py-1.5 rounded-md whitespace-nowrap shadow-lg"
          >
            {tooltip.label}
          </div>,
          document.body,
        )}
    </>
  );
};

export default SideBar;
