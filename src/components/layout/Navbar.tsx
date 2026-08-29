"use client";

import { Heart, MenuIcon, ShoppingCart, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { signOut, useSession } from "next-auth/react";
import { Badge } from "../ui/badge";
import { useCart } from "@/context/cartContext";

const links = [
  {
    path: "/",
    label: "Home",
  },
  {
    path: "/products",
    label: "Products",
  },
  {
    path: "/categories",
    label: "Categories",
  },
  {
    path: "/brands",
    label: "Brands",
  },
];

const Navbar = () => {
  const Pathname = usePathname();
  const { data: session, status } = useSession();
  const { cartDetails } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#fdfdf9]/90 backdrop-blur-md border-b border-[#e8e8e4] transition-all">
      <div className="container mx-auto">
        <nav className="flex h-18 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 group">
            <span className="text-xl font-extrabold tracking-tight text-[#2B2B2B]">
              EXCLUSIVE
            </span>
            <span className="text-xl font-extrabold text-[#FF9137]">.</span>
          </Link>

          {/* Desktop Nav Links */}
          <NavigationMenu className="hidden lg:block">
            <NavigationMenuList className="gap-1">
              {links.map((link, idx) => {
                const isActive = Pathname === link.path;
                return (
                  <NavigationMenuItem key={idx}>
                    <NavigationMenuLink
                      href={link.path}
                      className={cn(
                        "px-4 py-2 text-sm font-medium transition-colors rounded-lg",
                        isActive
                          ? "text-[#2B2B2B] font-semibold bg-[#FFFC8C]/60"
                          : "text-[#5F5F5F] hover:text-[#2B2B2B] hover:bg-[#FFFC8C]/30"
                      )}
                    >
                      {link.label}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            {status === "loading" ? (
              <span className="text-xs text-[#5F5F5F] animate-pulse">
                Loading...
              </span>
            ) : status === "unauthenticated" ? (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">Sign in</Link>
                </Button>
                <Button
                  size="sm"
                  className="bg-[#FF9137] hover:bg-[#FF9137]/90 text-white"
                  asChild
                >
                  <Link href="/register">Sign up</Link>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {/* Wishlist Link */}
                <Link
                  className="relative p-2 rounded-xl text-[#2B2B2B] hover:text-[#FF9137] hover:bg-[#FFFC8C]/30 transition-colors"
                  href="/wishlist"
                  aria-label="Wishlist"
                >
                  <Heart className="size-5" />
                  <Badge
                    className="absolute -top-1 -right-1 h-4.5 min-w-4.5 rounded-full px-1 text-[10px] font-bold bg-[#70FFD2] text-[#2B2B2B] ring-2 ring-[#fdfdf9] justify-center"
                    variant="default"
                  >
                    99
                  </Badge>
                </Link>

                {/* Cart Link */}
                <Link
                  className="relative p-2 rounded-xl text-[#2B2B2B] hover:text-[#FF9137] hover:bg-[#FFFC8C]/30 transition-colors"
                  href="/cart"
                  aria-label="Shopping Cart"
                >
                  <ShoppingCart className="size-5" />
                  {cartDetails && (
                    <Badge
                      className="absolute -top-1 -right-1 h-4.5 min-w-4.5 rounded-full px-1 text-[10px] font-bold bg-[#70FFD2] text-[#2B2B2B] ring-2 ring-[#fdfdf9] justify-center"
                      variant="default"
                    >
                      {cartDetails?.numOfCartItems}
                    </Badge>
                  )}
                </Link>

                {/* User Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="p-2 rounded-xl text-[#2B2B2B] hover:text-[#FF9137] hover:bg-[#FFFC8C]/30 transition-colors cursor-pointer outline-none">
                      <User className="size-5" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-52 rounded-2xl p-2 bg-card border border-[#e8e8e4] shadow-lg"
                  >
                    <DropdownMenuLabel className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[#5F5F5F]">
                      {session?.user?.name || "My Account"}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="my-1 border-[#e8e8e4]" />
                    <DropdownMenuItem asChild>
                      <Link
                        href="/allorders"
                        className="w-full cursor-pointer px-3 py-2 text-sm rounded-lg hover:bg-[#FFFC8C]/30 font-medium text-[#2B2B2B]"
                      >
                        My Orders
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="cursor-pointer px-3 py-2 text-sm rounded-lg text-[#FF9137] hover:bg-[#FFFC8C]/30 font-medium"
                      onClick={() => signOut({ callbackUrl: "/login" })}
                    >
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </div>

          {/* Mobile Navigation Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            {status === "authenticated" && (
              <Link
                className="relative p-2 text-[#2B2B2B]"
                href="/cart"
                aria-label="Shopping Cart"
              >
                <ShoppingCart className="size-5" />
                {cartDetails && (
                  <Badge
                    className="absolute -top-1 -right-1 h-4 min-w-4 rounded-full px-1 text-[10px] font-bold bg-[#70FFD2] text-[#2B2B2B]"
                    variant="default"
                  >
                    {cartDetails?.numOfCartItems}
                  </Badge>
                )}
              </Link>
            )}

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="rounded-xl border-[#e8e8e4]">
                  <MenuIcon className="h-5 w-5 text-[#2B2B2B]" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="top"
                className="max-h-screen overflow-auto bg-card border-b border-[#e8e8e4] p-6"
              >
                <SheetHeader>
                  <SheetTitle>
                    <Link href="/" className="flex items-center gap-1">
                      <span className="text-xl font-bold tracking-tight text-[#2B2B2B]">
                        EXCLUSIVE
                      </span>
                      <span className="text-xl font-bold text-[#FF9137]">.</span>
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 mt-6">
                  <div className="flex flex-col gap-2">
                    {links.map((link, idx) => {
                      const isActive = Pathname === link.path;
                      return (
                        <Link
                          key={idx}
                          href={link.path}
                          className={cn(
                            "px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                            isActive
                              ? "bg-[#FFFC8C]/60 text-[#2B2B2B] font-semibold"
                              : "text-[#5F5F5F] hover:bg-[#FFFC8C]/30"
                          )}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                  </div>

                  <div className="pt-4 border-t border-[#e8e8e4] flex flex-col gap-3">
                    {status === "loading" ? (
                      <span className="text-xs text-[#5F5F5F]">
                        Loading...
                      </span>
                    ) : status === "unauthenticated" ? (
                      <>
                        <Button variant="outline" className="w-full border-[#e8e8e4]" asChild>
                          <Link href="/login">Sign in</Link>
                        </Button>
                        <Button className="w-full bg-[#FF9137] hover:bg-[#FF9137]/90 text-white" asChild>
                          <Link href="/register">Sign up</Link>
                        </Button>
                      </>
                    ) : (
                      <>
                        <Link
                          href="/allorders"
                          className="px-4 py-2.5 rounded-xl text-sm font-medium text-[#2B2B2B] hover:bg-[#FFFC8C]/30"
                        >
                          My Orders
                        </Link>
                        <Button
                          variant="outline"
                          className="w-full text-[#FF9137] border-[#e8e8e4] hover:bg-[#FFFC8C]/30"
                          onClick={() => signOut({ callbackUrl: "/login" })}
                        >
                          Sign Out
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
