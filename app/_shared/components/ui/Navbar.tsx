"use client";

import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ExternalLink } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { navigation } from "../../../../src/data/navigation";
import { institute } from "../../../../src/data/institute";
import { useAnchorNavigation } from "../../hooks/useAnchorNavigation";
import type { NavItem } from "../../../../src/data/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const navigateTo = useAnchorNavigation();

  // Handle hash navigation on page load
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      window.history.replaceState(null, "", window.location.pathname);
      const timer = setTimeout(() => {
        navigateTo(hash);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [pathname, navigateTo]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close mega-menu on route change
  useEffect(() => {
    setMegaOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  const handleNavClick = (href: string) => {
    setMegaOpen(null);
    setMobileOpen(false);
    setMobileExpanded(null);
    router.push(href);
  };

  const handleAnchorClick = (href: string) => {
    setMegaOpen(null);
    setMobileOpen(false);
    setMobileExpanded(null);

    // External link
    if (href.startsWith("http")) {
      window.open(href, "_blank", "noopener noreferrer");
      return;
    }

    // Hash link on current page
    if (href.startsWith("#")) {
      const id = href.slice(1);
      if (pathname === "/") {
        navigateTo(id);
      } else {
        router.push(`/${href}`);
      }
      return;
    }

    // Route link (possibly with hash)
    const [route, hash] = href.split("#");
    if (hash && pathname === route) {
      navigateTo(hash);
    } else {
      router.push(href);
    }
  };

  const handleLogoClick = () => {
    setMegaOpen(null);
    setMobileOpen(false);
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      router.push("/");
    }
  };

  const toggleMega = (label: string) => {
    setMegaOpen(megaOpen === label ? null : label);
  };

  const isActive = (href?: string) => href && pathname === href;

  const isExternal = (href: string) => href.startsWith("http");

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border">
        <div className="absolute inset-0 bg-zinc-900/80 backdrop-blur-xl" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <button
              onClick={handleLogoClick}
              className="flex items-center gap-2 shrink-0 bg-transparent border-none cursor-pointer"
            >
              <Image
                src={institute.logo}
                alt={institute.name}
                width={80}
                height={80}
              />
              <span className="font-serif font-thin hidden sm:flex lg:hidden xl:flex text-primary text-sm flex-col text-start">
                European & Icon
                <span className="text-secondary font-sans_serif">
                  Institute
                </span>
              </span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navigation.map((item) => {
                const isOpen = megaOpen === item.label;
                const active = isActive(item.href);
                return (
                  <button
                    key={item.label}
                    onClick={() => toggleMega(item.label)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs uppercase font-bold rounded-lg transition-colors whitespace-nowrap border ${
                      isOpen
                        ? "bg-gold text-black border-gold"
                        : active
                          ? "bg-gold/20 text-gold border-gold/30"
                          : "border-transparent text-secondary hover:bg-surface-hover hover:text-primary"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Mobile hamburger */}
            <div className="lg:hidden">
              <button
                onClick={() => {
                  setMobileOpen(!mobileOpen);
                  setMegaOpen(null);
                }}
                className="inline-flex items-center justify-center p-2 rounded-lg text-secondary hover:text-primary hover:bg-surface-hover transition-colors border border-border bg-transparent"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Desktop mega-menu panel */}
      {megaOpen && (
        <div className="hidden lg:block fixed top-20 left-0 right-0 z-40 border-b border-border">
          <div className="absolute inset-0 bg-zinc-900/95 backdrop-blur-xl" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            {(() => {
              const item = navigation.find((n) => n.label === megaOpen);
              if (!item) return null;

              // If the item has direct anchors (no children), show them as a simple list
              if (item.anchors && item.anchors.length > 0 && (!item.children || item.children.length === 0)) {
                return (
                  <div>
                    <p className="text-xs text-muted uppercase tracking-wider mb-4">
                      {item.label}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {item.anchors.map((anchor) => (
                        <button
                          key={anchor.href}
                          onClick={() => handleAnchorClick(anchor.href)}
                          className="flex items-center gap-2 p-3 rounded-lg text-left hover:bg-surface-hover transition-colors group"
                        >
                          <span className="text-sm font-semibold text-primary group-hover:text-gold transition-colors">
                            {anchor.label}
                          </span>
                          {isExternal(anchor.href) && (
                            <ExternalLink size={12} className="text-muted shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              }

              // If the item has children (sub-sections), show them as cards with anchor links inside
              if (item.children && item.children.length > 0) {
                return (
                  <div>
                    <p className="text-xs text-muted uppercase tracking-wider mb-4">
                      {item.label}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {item.children.map((child) => (
                        <div
                          key={child.label}
                          className="rounded-xl border border-border bg-surface/50 p-5 hover:border-gold/30 transition-colors"
                        >
                          <h3 className="text-sm font-bold text-primary mb-3">
                            {child.label}
                          </h3>
                          {child.anchors && child.anchors.length > 0 && (
                            <div className="space-y-1">
                              {child.anchors.map((anchor) => (
                                <button
                                  key={anchor.href}
                                  onClick={() => handleAnchorClick(anchor.href)}
                                  className="flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-xs text-secondary hover:bg-surface-hover hover:text-gold transition-colors"
                                >
                                  {anchor.label}
                                  {isExternal(anchor.href) && (
                                    <ExternalLink size={10} className="text-muted shrink-0" />
                                  )}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              // Fallback: link to the page itself
              return (
                <button
                  onClick={() => handleNavClick(item.href)}
                  className="text-sm text-secondary hover:text-gold transition-colors"
                >
                  Ir para {item.label} →
                </button>
              );
            })()}
          </div>
          {/* Click-away overlay */}
          <div
            className="fixed inset-0 z-[-1]"
            onClick={() => setMegaOpen(null)}
          />
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          {/* Menu panel */}
          <div className="absolute top-20 left-0 right-0 bottom-0 bg-zinc-900/95 backdrop-blur-xl border-t border-border overflow-y-auto">
            <div className="mx-auto max-w-7xl px-4 py-4 space-y-1">
              {navigation.map((item) => {
                const isExpanded = mobileExpanded === item.label;
                const active = isActive(item.href);
                const hasSubItems =
                  (item.children && item.children.length > 0) ||
                  (item.anchors && item.anchors.length > 0);

                if (!hasSubItems) {
                  return (
                    <button
                      key={item.label}
                      onClick={() => handleNavClick(item.href)}
                      className={`w-full text-left px-4 py-3 rounded-lg text-md font-sans transition-colors border ${
                        active
                          ? "bg-gold text-black border-gold"
                          : "border-border text-secondary hover:bg-surface-hover hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                }

                return (
                  <div key={item.label}>
                    <button
                      onClick={() =>
                        setMobileExpanded(isExpanded ? null : item.label)
                      }
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-md font-sans transition-colors border ${
                        isExpanded
                          ? "border-gold text-gold"
                          : active
                            ? "bg-gold text-black border-gold"
                            : "border-border text-secondary hover:bg-surface-hover hover:text-primary"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="ml-4 mt-1 space-y-1 pb-2 border-l border-border/50 pl-3">
                        {/* Direct anchors */}
                        {item.anchors?.map((anchor) => (
                          <button
                            key={anchor.href}
                            onClick={() => handleAnchorClick(anchor.href)}
                            className="block w-full text-left px-3 py-2 text-sm rounded-lg text-secondary hover:bg-surface-hover hover:text-primary transition-colors"
                          >
                            {anchor.label}
                          </button>
                        ))}
                        {/* Children with their anchors */}
                        {item.children?.map((child) => (
                          <div key={child.label}>
                            <p className="px-3 py-1 text-xs font-bold text-muted uppercase tracking-wider">
                              {child.label}
                            </p>
                            {child.anchors?.map((anchor) => (
                              <button
                                key={anchor.href}
                                onClick={() => handleAnchorClick(anchor.href)}
                                className="block w-full text-left px-3 py-2 text-sm rounded-lg text-secondary hover:bg-surface-hover hover:text-primary transition-colors"
                              >
                                {anchor.label}
                              </button>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
