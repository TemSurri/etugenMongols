import { DropdownChevron } from "../DropdownChevron";
import { Link, NavLink } from "react-router-dom";
import type { Lang } from "../../context/language";
import type { useAuth } from "../../sections/auth/hooks/useAuth";
import {
  getNavigationItems,
  isParentActive,
  isRouteActive,
  type UserMenuItem,
} from "./navigationConfig";
type Props = Pick<
  ReturnType<typeof useAuth>,
  "user" | "isLoggedIn" | "loading" | "logout" | "sessionError" | "refreshAuth"
> & {
  lang: Lang;
  userMenuItems: UserMenuItem[];
  currentPath: string;
  openMobileGroup: string | null;
  setOpenMobileGroup: (group: string | null) => void;
  closeMenu: () => void;
  handleNavClick: (to: string) => void;
};
export default function MobileNavigation({
  lang,
  user,
  isLoggedIn,
  loading,
  sessionError,
  refreshAuth,
  logout,
  userMenuItems,
  currentPath,
  openMobileGroup,
  setOpenMobileGroup,
  closeMenu,
  handleNavClick,
}: Props) {
  return (
    <div
      id="mobile-navigation"
      className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-[#efe7d4] bg-white px-4 py-4 shadow-[0_18px_45px_rgba(39,48,29,0.08)] sm:max-h-[calc(100dvh-6rem)] xl:hidden"
    >
      <nav
        className="mx-auto flex max-w-7xl flex-col gap-1"
        aria-label="Mobile navigation"
      >
        {getNavigationItems(lang).map((item) => {
          const hasDropdown = Boolean(item.children?.length);

          const isOpen = openMobileGroup === item.label;

          if (!hasDropdown) {
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => handleNavClick(item.to)}
                className={({ isActive }) =>
                  [
                    "px-1 py-3 text-base font-semibold no-underline transition-colors",

                    isActive
                      ? "text-[#9a7b26]"
                      : "text-[#27301d]/82 hover:text-[#27301d]",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            );
          }

          return (
            <div key={item.to} className="border-b border-[#efe7d4]">
              <button
                type="button"
                onClick={() => setOpenMobileGroup(isOpen ? null : item.label)}
                className={[
                  "flex w-full items-center justify-between px-1 py-3 text-left text-base font-semibold transition-colors",

                  isParentActive(currentPath, item)
                    ? "text-[#9a7b26]"
                    : "text-[#27301d]/85",
                ].join(" ")}
                aria-expanded={isOpen}
              >
                <span>{item.label}</span>

                <DropdownChevron className={isOpen ? "rotate-180" : ""} />
              </button>

              {isOpen && (
                <div className="pb-3 pl-4">
                  {item.children?.map((child) => {
                    const childActive = isRouteActive(currentPath, child.to);

                    return (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        onClick={() => handleNavClick(child.to)}
                        className={[
                          "block px-2 py-2 text-sm font-medium no-underline transition-colors",

                          childActive
                            ? "text-[#9a7b26]"
                            : "text-[#27301d]/72 hover:text-[#27301d]",
                        ].join(" ")}
                      >
                        {child.label}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* AUTH - MOBILE */}

        {loading && <div role="status" className="mt-4 space-y-3 border-t border-[#efe7d4] pt-4"><span className="sr-only">{lang === "mn" ? "Ачаалж байна…" : "Checking session…"}</span><div className="workspace-skeleton h-10 w-full" /><div className="workspace-skeleton h-10 w-2/3" /></div>}
        {!loading && sessionError && !user && (
          <button className="mt-4 py-3 text-left text-sm font-medium" onClick={() => void refreshAuth()}>
            {lang === "mn" ? "Сервертэй холбогдож чадсангүй." : "Server currently unavailable."}
            <span className="block underline underline-offset-2">{lang === "mn" ? "Дахин оролдох" : "Try again"}</span>
          </button>
        )}
        {!loading && !(sessionError && !user) && (
          <div className="mt-4 border-t border-[#efe7d4] pt-4">
            {isLoggedIn && user ? (
              <div>
                <div className="px-1 pb-3">
                  <p className="text-sm font-semibold text-[#27301d]">
                    {lang === "mn" ? "Сайн байна уу" : "Hi"}, {user.firstName}
                  </p>
                </div>

                {userMenuItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={closeMenu}
                    className="block px-1 py-3 text-base font-semibold text-[#27301d]/82 no-underline transition-colors hover:text-[#27301d]"
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="mt-2 border-t border-[#efe7d4] pt-3">
                  <button
                    type="button"
                    onClick={async () => {
                      closeMenu();

                      await logout();
                    }}
                    className="flex min-h-12 w-full items-center justify-center bg-[#27301d] px-5 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#9a7b26]"
                  >
                    {lang === "mn" ? "Гарах" : "Logout"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/auth/login"
                  onClick={closeMenu}
                  className="flex min-h-12 items-center justify-center border border-[#e6dcc3] bg-[#fffaf0] px-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#27301d] no-underline transition-colors hover:bg-white"
                >
                  {lang === "mn" ? "Нэвтрэх" : "Login"}
                </Link>

                <Link
                  to="/auth/signup"
                  onClick={closeMenu}
                  className="flex min-h-12 items-center justify-center bg-[#27301d] px-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white no-underline transition-colors hover:bg-[#9a7b26]"
                >
                  {lang === "mn" ? "Бүртгүүлэх" : "Sign Up"}
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </div>
  );
}
