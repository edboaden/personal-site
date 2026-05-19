import ThemeToggle from "./ThemeToggle";

interface NavItem {
  label: string;
  href: string;
}

interface HeaderProps {
  name: string;
  location: string;
  nav: NavItem[];
}

export default function Header({ name, location, nav }: HeaderProps) {
  return (
    <header className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-x-4 px-6 sm:px-8 py-6 sm:py-8 items-center">
      {/* Name: cols 1–2 at all breakpoints */}
      <span className="col-span-2 text-sm">{name}</span>

      {/* Location: hidden on mobile, col 4–5 tablet, col 5–6 desktop */}
      <span className="hidden sm:block sm:col-start-4 sm:col-span-2 lg:col-start-5 lg:col-span-2 text-sm">
        {location}
      </span>

      {/* Nav links: col 3 mobile, col 7 tablet+, col 7 desktop */}
      <nav className="col-start-3 col-span-1 sm:col-start-7 sm:col-span-1 lg:col-start-7 lg:col-span-1 flex gap-4">
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-sm underline underline-offset-4"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Theme toggle: col 4 mobile, col 8 tablet, col 12 desktop */}
      <div className="col-start-4 col-span-1 sm:col-start-8 sm:col-span-1 lg:col-start-12 lg:col-span-1 flex justify-end">
        <ThemeToggle />
      </div>
    </header>
  );
}
