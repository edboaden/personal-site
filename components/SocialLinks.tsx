interface SocialLink {
  label: string;
  href: string;
}

export default function SocialLinks({ links }: { links: SocialLink[] }) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-x-4 px-6 sm:px-8 py-10 sm:py-12">
      <div className="col-span-4 sm:col-span-8 lg:col-span-12 flex gap-6 sm:gap-8">
        {links.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="text-sm underline underline-offset-4"
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
