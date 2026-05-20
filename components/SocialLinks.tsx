interface SocialLink {
  label: string;
  href: string;
}

interface SocialLinksProps {
  links: SocialLink[];
  location: string;
}

export default function SocialLinks({ links, location }: SocialLinksProps) {
  return (
    <footer className="col-span-4 sm:col-span-8 lg:col-span-12 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 py-10 sm:py-12">
      <div className="flex gap-6 sm:gap-8">
        {links.map(({ label, href }) => (
          <a key={label} href={href} className="underline underline-offset-4">
            {label}
          </a>
        ))}
      </div>
      <span>{location}</span>
    </footer>
  );
}
