interface HeroProps {
  title: string;
  bio: string;
}

export default function Hero({ title, bio }: HeroProps) {
  return (
    <section className="col-span-4 sm:col-span-8 lg:col-span-12 grid grid-cols-subgrid py-12 sm:py-16 lg:py-20">
      <h1 className="col-span-4 sm:col-span-4 lg:col-span-6 text-[clamp(3rem,10vw,8rem)] font-light leading-[0.95] tracking-tight mb-10 sm:mb-0">
        {title.split(' ').map((word, i) => (
          <span
            key={word}
            className="text-highlight block w-fit"
            style={{ '--highlight-delay': `${0.1 + i * 0.2}s` } as React.CSSProperties}
          >
            {word}
          </span>
        ))}
      </h1>
      <p className="col-span-4 sm:col-start-5 sm:col-span-4 lg:col-start-8 lg:col-span-5 text-base leading-relaxed self-end">
        {bio}
      </p>
    </section>
  );
}
