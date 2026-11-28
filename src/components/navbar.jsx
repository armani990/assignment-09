
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { useSession, signOut } from "@/lib/auth-client";
import { useTheme } from "@/components/theme-provider";
import {
  UserRound,
  LogOut,
  ChevronDown,
  LayoutDashboard,
  Settings,
  Sun,
  Moon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Browse Menu" },
];

function PizzaMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px]">
      <path
        d="M12 3.2 3.6 19.4a1 1 0 0 0 1.2 1.4c2.3-.7 4.7-1 7.2-1s4.9.3 7.2 1a1 1 0 0 0 1.2-1.4L12 3.2Z"
        fill="#fff"
      />
      <circle cx="12" cy="9.6" r="1.15" fill="#ea3d1b" />
      <circle cx="9.4" cy="14.4" r="1.05" fill="#ea3d1b" />
      <circle cx="14.7" cy="14.4" r="1.05" fill="#ea3d1b" />
    </svg>
  );
}

function initialsOf(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "PH";

  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}

function dashboardHrefForRole(role) {
  if (role === "admin") return "/dashboard/admin";
  if (role === "vendor") return "/dashboard/vendor";
  if (role === "customer") return "/dashboard/customer";

  return "/dashboard";
}

function linkClass(active) {
  return `text-[15px] transition-colors ${
    active ? "text-brand" : "text-nav-muted hover:text-nav-foreground"
  }`;
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = useSession();
  const user = session?.user;

  const { theme, toggleTheme } = useTheme();

  const dashboardHref = dashboardHrefForRole(user?.role);

  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  async function handleLogout() {
    try {
      await signOut();
      setMobileOpen(false);
      toast.success("Logged out successfully.");
      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Logout failed. Please try again.");
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-nav">
      <div className="relative mx-auto flex h-[70px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="PizzaHub home"
        >
          <motion.span
            whileHover={{ rotate: -8, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={{ duration: 0.2 }}
            className="flex size-8 items-center justify-center rounded-[10px] bg-brand"
          >
            <PizzaMark />
          </motion.span>

          <span className="font-heading flex items-baseline gap-1.5 text-[22px] leading-none font-bold tracking-tight">
            <span className="text-nav-foreground">Pizza</span>
            <span className="text-brand">Hub</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`${linkClass(active)} relative py-2`}
              >
                {link.label}
                <motion.span
                  className="absolute right-0 bottom-0 left-0 h-0.5 origin-left rounded-full bg-brand"
                  initial={false}
                  animate={{ scaleX: active ? 1 : 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.25 }}
                />
              </Link>
            );
          })}

          {user && (
            <Link
              href={dashboardHref}
              aria-current={
                pathname.startsWith(dashboardHref) ? "page" : undefined
              }
              className={`${linkClass(pathname.startsWith(dashboardHref))} relative py-2`}
            >
              Dashboard
              <motion.span
                className="absolute right-0 bottom-0 left-0 h-0.5 origin-left rounded-full bg-brand"
                initial={false}
                animate={{
                  scaleX: pathname.startsWith(dashboardHref) ? 1 : 0,
                }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.25 }}
              />
            </Link>
          )}
        </nav>

        {/* Desktop Auth */}
        <div className="hidden items-center gap-6 md:flex">
          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
            className="flex size-10 items-center justify-center rounded-full border border-border text-nav-muted transition-colors hover:bg-accent hover:text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="size-5" />
            ) : (
              <Moon className="size-5" />
            )}
          </motion.button>

          {isPending ? null : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                className="flex items-center gap-2 rounded-full outline-none transition-opacity hover:opacity-90"
                aria-label="Open profile menu"
              >
                <Avatar className="size-9 border border-white/10">
                  <AvatarImage
                    src={user.image || ""}
                    alt={user.name || "User"}
                  />

                  <AvatarFallback className="bg-brand font-heading text-sm font-bold text-white">
                    {initialsOf(user.name)}
                  </AvatarFallback>
                </Avatar>

                <ChevronDown className="size-4 text-nav-muted" />
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="w-56 border-border bg-popover text-popover-foreground"
              >
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="font-normal">
                    <p className="truncate text-sm font-semibold">
                      {user.name}
                    </p>

                    <p className="truncate text-xs text-muted-foreground">
                      {user.email}
                    </p>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>

                <DropdownMenuSeparator className="bg-border" />

                <DropdownMenuItem
                  onClick={() => router.push(dashboardHref)}
                  className="cursor-pointer text-muted-foreground focus:bg-accent focus:text-accent-foreground"
                >
                  <LayoutDashboard className="mr-2 size-4" />
                  Dashboard
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => router.push("/dashboard/profile")}
                  className="cursor-pointer text-muted-foreground focus:bg-accent focus:text-accent-foreground"
                >
                  <Settings className="mr-2 size-4" />
                  Profile Settings
                </DropdownMenuItem>

                <DropdownMenuSeparator className="bg-border" />

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer text-muted-foreground focus:bg-accent focus:text-accent-foreground"
                >
                  <LogOut className="mr-2 size-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href="/signin" className={linkClass(false)}>
                Sign In
              </Link>

              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <Link
                  href="/signup"
                  className="block rounded-full bg-brand px-6 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong"
                >
                  Sign Up
                </Link>
              </motion.div>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          whileTap={{ scale: 0.9 }}
          className="flex size-10 items-center justify-center rounded-lg text-nav-foreground md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {mobileOpen ? (
              <path d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 bg-nav md:hidden"
          >
            <div className="px-5 pt-2 pb-6">
              <div className="flex justify-end py-3">
                <motion.button
                  type="button"
                  onClick={toggleTheme}
                  whileTap={{ scale: 0.96 }}
                  aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                  className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-nav-muted transition-colors hover:bg-accent hover:text-foreground"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="size-4" />
                      Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="size-4" />
                      Dark Mode
                    </>
                  )}
                </motion.button>
              </div>

              <nav className="flex flex-col">
                {navLinks.map((link, index) => {
                  const active = pathname === link.href;

                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={`block py-3 text-base transition-colors ${
                          active
                            ? "text-brand"
                            : "text-nav-muted hover:text-nav-foreground"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}

                {user && (
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: 0.1 }}
                  >
                    <Link
                      href={dashboardHref}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-3 text-base transition-colors ${
                        pathname.startsWith(dashboardHref)
                          ? "text-brand"
                          : "text-nav-muted hover:text-nav-foreground"
                      }`}
                    >
                      Dashboard
                    </Link>
                  </motion.div>
                )}
              </nav>

              <div className="mt-3 border-t border-border pt-4">
                {isPending ? null : user ? (
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3 pb-2">
                      <Avatar className="size-9 border border-white/10">
                        <AvatarImage
                          src={user.image || ""}
                          alt={user.name || "User"}
                        />

                        <AvatarFallback className="bg-brand font-heading text-sm font-bold text-white">
                          {initialsOf(user.name)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-nav-foreground">
                          {user.name}
                        </p>

                        <p className="truncate text-xs text-nav-muted">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={dashboardHref}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 py-2 text-base text-nav-muted hover:text-nav-foreground"
                    >
                      <LayoutDashboard className="size-4" />
                      Dashboard
                    </Link>

                    <Link
                      href="/dashboard/profile"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 py-2 text-base text-nav-muted hover:text-nav-foreground"
                    >
                      <Settings className="size-4" />
                      Profile Settings
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center gap-2 py-2 text-left text-base text-nav-muted hover:text-nav-foreground"
                    >
                      <LogOut className="size-4" />
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/signin"
                      className="rounded-full border border-border px-5 py-2.5 text-center text-[15px] font-semibold text-nav-foreground transition-colors hover:bg-accent"
                    >
                      Sign In
                    </Link>

                    <motion.div
                      whileTap={{ scale: 0.97 }}
                    >
                      <Link
                        href="/signup"
                        className="block rounded-full bg-brand px-5 py-2.5 text-center text-[15px] font-semibold text-white transition-colors hover:bg-brand-strong"
                      >
                        Sign Up
                      </Link>
                    </motion.div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
