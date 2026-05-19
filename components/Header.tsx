import ThemeToggle from "./ThemeToggle";

interface NavItem {
  label: string;
  href: string;
}

interface HeaderProps {
  name: string;
  nav: NavItem[];
}

export default function Header({ name, nav }: HeaderProps) {
  return (
    <header className="col-span-4 sm:col-span-8 lg:col-span-12 grid grid-cols-subgrid items-center py-6 sm:py-8">
      {/* Name: cols 1–2 at all breakpoints */}
      <span className="col-span-2">{name}</span>

      {/* Nav links: col 3 mobile, col 7 tablet+, col 7 desktop */}
      <nav className="col-start-3 col-span-1 sm:col-start-7 sm:col-span-1 lg:col-start-7 lg:col-span-1 flex gap-4">
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="underline underline-offset-4"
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
