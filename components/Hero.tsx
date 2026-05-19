interface HeroProps {
  title: string;
  bio: string;
}

export default function Hero({ title, bio }: HeroProps) {
  return (
    <section className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-x-4 px-6 sm:px-8 py-12 sm:py-16 lg:py-20">
      <h1 className="col-span-4 sm:col-span-4 lg:col-span-6 text-[clamp(3rem,10vw,8rem)] font-light leading-[0.95] tracking-tight mb-10 sm:mb-0">
        {title}
      </h1>
      <p className="col-span-4 sm:col-start-5 sm:col-span-4 lg:col-start-8 lg:col-span-5 text-base leading-relaxed self-start">
        {bio}
      </p>
    </section>
  );
}
