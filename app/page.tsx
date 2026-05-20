import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SocialLinks from "@/components/SocialLinks";

interface FrontMatter {
  title: string;
  location: string;
  bio: string;
  links: {
    github: string;
    instagram: string;
    linkedin: string;
  };
  nav: Array<{ label: string; href: string }>;
}

export default function Home() {
  const filePath = path.join(process.cwd(), "content", "about.md");
  const { data } = matter(fs.readFileSync(filePath, "utf8"));
  const fm = data as FrontMatter;

  const socialLinks = [
    { label: "GitHub", href: fm.links.github },
    { label: "Instagram", href: fm.links.instagram },
    { label: "LinkedIn", href: fm.links.linkedin },
  ];

  return (
    <main className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-x-4 px-6 sm:px-8 max-w-7xl mx-auto w-full">
      <Header name="Ed Boaden" nav={fm.nav} />
      <Hero title={fm.title} bio={fm.bio} />
      <SocialLinks links={socialLinks} location={fm.location} />
    </main>
  );
}
