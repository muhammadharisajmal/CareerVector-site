"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import {
  Bookmark,
  ChevronDown,
  Search,
  Menu,
  X,
  Compass,
  Route,
  CodeXml,
  BookOpen,
  Library,
  Layers,
  Newspaper,
  Scale,
  ListChecks,
} from "lucide-react";
import { VectorIcon } from "@/components/common/VectorIcon";

const SearchModal = dynamic(
  () => import("@/components/search/SearchModal").then((m) => m.SearchModal),
  { ssr: false },
);
const groups = [
  [
    "Explore",
    [
      ["Careers", "/careers", Compass],
      ["Career quiz", "/quiz", ListChecks],
      ["Compare careers", "/compare", Scale],
    ],
  ],
  [
    "Learn",
    [
      ["Skills", "/skills", CodeXml],
      ["Guides", "/guides", BookOpen],
      ["Articles", "/articles", Newspaper],
      ["Resources", "/resources", Library],
    ],
  ],
  ["Roadmaps", [["Roadmaps", "/roadmaps", Route]]],
  ["Projects", [["Projects", "/projects", Layers]]],
] as const;

export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState("");
  const [search, setSearch] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const active = (url: string) => path === url || path.startsWith(url + "/");
  function find() {
    setOpen("");
    setSearch(true);
  }
  useEffect(() => {
    setOpen("");
    setSearch(false);
  }, [path]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        setOpen("");
        trigger.current?.focus();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !search) {
        e.preventDefault();
        find();
      }
    }
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen("");
    }
    window.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      window.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open, search]);
  function toggle(label: string, button: HTMLButtonElement) {
    trigger.current = button;
    setOpen(open === label ? "" : label);
  }
  return (
    <>
      <header
        className="site-nav"
        ref={header}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen("");
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20 gap-2">
          <Link
            className="wordmark"
            href="/"
            aria-label="CareerVector — Discovery Platform"
          >
            <VectorIcon size={34} className="w-8 h-8" />
            CareerVector
          </Link>
          <nav aria-label="Main" className="hidden lg:flex gap-2">
            {groups.map(([name, items]) =>
              items.length === 1 ? (
                <Link
                  key={name}
                  href={items[0][1]}
                  className="nav-item"
                  data-active={active(items[0][1])}
                >
                  {name}
                </Link>
              ) : (
                <div
                  className="relative"
                  key={name}
                  onBlur={(e) => {
                    if (
                      open === name &&
                      !e.currentTarget.contains(e.relatedTarget)
                    )
                      setOpen("");
                  }}
                >
                  <button
                    className="nav-item"
                    data-active={items.some(([, url]) => active(url))}
                    aria-expanded={open === name}
                    onClick={(e) => toggle(name, e.currentTarget)}
                  >
                    {name}
                    <ChevronDown size={15} />
                  </button>
                  <div className="flyout" hidden={open !== name}>
                    {items.map(([label, url, Icon]) => (
                      <Link key={label} href={url} data-active={active(url)}>
                        <Icon size={18} />
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              ),
            )}
          </nav>
          <div className="flex items-center gap-2">
            <button
              className="nav-search"
              aria-label="Search site"
              onClick={find}
            >
              <Search size={18} />
              <span className="hidden lg:inline">Search</span>
              <kbd className="hidden lg:inline">Ctrl K</kbd>
            </button>
            <Link href="/plan" className="plan-link hidden sm:flex">
              <Bookmark size={16} />
              My plan
            </Link>
            <button
              aria-label="Toggle mobile menu"
              className="lg:hidden p-2.5"
              aria-expanded={open === "mobile"}
              onClick={(e) => toggle("mobile", e.currentTarget)}
            >
              {open === "mobile" ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open === "mobile" && (
          <nav aria-label="Mobile" className="mobile-links lg:hidden">
            <Link href="/plan">
              <Bookmark size={18} />
              My plan
            </Link>
            {groups.map(([name, items]) => (
              <div key={name}>
                {items.map(([label, url, Icon]) => (
                  <Link key={label} href={url} data-active={active(url)}>
                    <Icon size={18} />
                    {label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        )}
      </header>
      {search && <SearchModal isOpen onClose={() => setSearch(false)} />}
    </>
  );
}
