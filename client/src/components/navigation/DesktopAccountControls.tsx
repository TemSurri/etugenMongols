import { DropdownChevron } from "../DropdownChevron";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { Lang } from "../../context/language";
import type { useAuth } from "../../sections/auth/hooks/useAuth";
import type { UserMenuItem } from "./navigationConfig";

type Props = Pick<ReturnType<typeof useAuth>, "user" | "isLoggedIn" | "loading" | "logout" | "sessionError" | "refreshAuth"> & { lang: Lang; userMenuItems: UserMenuItem[] };
export default function DesktopAccountControls({ lang, user, isLoggedIn, loading, logout, userMenuItems, sessionError, refreshAuth }: Props) {
  const menu = useRef<HTMLDetailsElement>(null);
  const [leaving, setLeaving] = useState(false);
  const close = () => { if (menu.current) menu.current.open = false; };
  return <div className="hidden h-11 w-[12rem] shrink-0 items-center justify-end xl:flex">

    {loading ? <div aria-label={lang === "mn" ? "Нэвтрэх мэдээлэл ачаалж байна" : "Checking session"} role="status" className="workspace-skeleton h-10 w-full" /> : sessionError && !user ? <button className="text-right text-xs font-medium text-[#667056]" onClick={() => void refreshAuth()}>
      {lang === "mn" ? "Сервертэй холбогдож чадсангүй." : "Server currently unavailable."}
      <span className="block underline underline-offset-2">{lang === "mn" ? "Дахин оролдох" : "Try again"}</span>
    </button> : isLoggedIn && user ? <details ref={menu} className="group relative w-full" onKeyDown={e => { if (e.key === "Escape") { close(); menu.current?.querySelector<HTMLElement>("summary")?.focus(); } }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>

      <summary className="flex h-11 cursor-pointer list-none items-center justify-between gap-2 border border-[#e6dcc3] bg-[#fffaf0] px-3 text-xs font-bold uppercase tracking-[0.1em] transition-colors hover:border-[#d8caa5] hover:bg-white [&::-webkit-details-marker]:hidden">
        <span className="truncate">{lang === "mn" ? "Сайн уу" : "Hi"}, {user.firstName}</span>
        <DropdownChevron className="group-open:rotate-180" />
      </summary>

      <div className="navigation-dropdown navigation-dropdown-enter absolute right-0 top-full mt-3">

        {userMenuItems.map(item => <Link key={item.to} to={item.to} onClick={close} className="block px-4 py-3 text-sm font-semibold text-[#27301d]/80 transition-colors hover:bg-[#fffaf0] hover:text-[#27301d]">
          {item.label}
        </Link>)}

        <div className="my-1 border-t border-[#efe7d4]" />

        <button disabled={leaving} className="w-full px-4 py-3 text-left text-sm font-semibold text-[#27301d]/80 transition-colors hover:bg-[#fffaf0] hover:text-[#9a7b26] disabled:opacity-50" onClick={async () => { if (leaving) return; setLeaving(true); try { await logout(); close(); } finally { setLeaving(false); } }}>
          {leaving ? (lang === "mn" ? "Гарч байна…" : "Signing out…") : lang === "mn" ? "Гарах" : "Sign out"}
        </button>

      </div>

    </details> : <div className="flex w-full gap-2">
      <Link to="/auth/login" className="flex h-11 flex-1 items-center justify-center border border-[#e6dcc3] bg-[#fffaf0] text-xs font-bold uppercase tracking-[0.1em] text-[#27301d] transition-colors hover:border-[#d8caa5] hover:bg-white">
        {lang === "mn" ? "Нэвтрэх" : "Login"}
      </Link>
      <Link to="/auth/signup" className="flex h-11 flex-1 items-center justify-center bg-[#27301d] text-xs font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#9a7b26]">
        {lang === "mn" ? "Бүртгүүлэх" : "Sign up"}
      </Link>
    </div>}

  </div>;
}
