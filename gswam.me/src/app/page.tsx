import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { interests, links, projects, publications, site, skills } from "@/data/site";

const delay = (ms: number, rise = 10) =>
  ({ "--delay": `${ms}ms`, "--rise": `${rise}px` }) as React.CSSProperties;

const h2 = "display text-[clamp(2.25rem,4vw,2.75rem)] leading-[1.2]";

export default function Home() {
  return (
    <>
      <Hero image="/images/home/hero.webp" video="/video/hero.mp4">
        <h1 className="display intro text-[clamp(2.5rem,7vw,3.9rem)] leading-[1.15]" style={delay(0, 12)}>
          {site.name}
        </h1>
        <hr className="intro mx-auto my-9 w-[5.5rem] border-t border-white" style={delay(80, 0)} />
        <p className="display intro text-[clamp(1.05rem,2.4vw,1.35rem)] text-white/85" style={delay(140, 8)}>
          {site.tagline}
        </p>
      </Hero>

      <section className="wrap grid items-start gap-x-16 gap-y-10 py-12 md:grid-cols-[1fr_24rem]">
        <div className="max-w-[46rem]">
          <div className="display space-y-[1.3em] text-[1.35rem] leading-[1.3] [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4">
            <p>
              I am a graduate of the University of Rochester, with a BA in data science and minors in
              computer science and epidemiology. I hope to learn more about the disparities that
              underlie our health systems and how to best help the communities affected by them. I am
              a passionate and hard-working data science professional and am excited to use what I
              learn on my journey to make a positive impact through data-driven research.
            </p>
            <p>
              This website is a collection of my work and personal projects covering a variety of my
              interests over the years. Some of these include:
            </p>
          </div>
          <ul className="bullets my-6 columns-2 gap-x-8 sm:columns-3 lg:columns-5">
            {interests.map((interest) => (
              <li key={interest} className="break-inside-avoid">
                {interest}
              </li>
            ))}
          </ul>
          <div className="display space-y-[1.3em] text-[1.35rem] leading-[1.3] [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4">
            <p>
              If you’re interested in seeing some of my work, feel free to visit my{" "}
              <Link href="/projects/">projects</Link> page. If you’re interested in purchasing some of
              my prints, canvases, or photobooks, feel free to visit my{" "}
              <a href={links.shop} target="_blank" rel="noopener noreferrer">
                shop
              </a>
              . And if you’d like to contact me or support me in any way, visit my{" "}
              <Link href="/contact/">contact</Link> page.
            </p>
            <p>Thanks for visiting!</p>
          </div>
        </div>
        <Image
          src="/images/home/portrait.webp"
          alt="Goutham Swaminathan smiling on a hiking trail in a green valley"
          width={960}
          height={1280}
          sizes="(min-width: 768px) 384px, 80vw"
          className="mx-auto aspect-square w-full max-w-sm rounded-full object-cover object-[50%_35%]"
        />
      </section>

      <div className="bar" />

      <section aria-labelledby="skills" className="wrap py-10">
        <h2 id="skills" className={h2}>
          My Skills
        </h2>
        <div className="mt-4 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {skills.map((group) => (
            <div key={group.group}>
              <h3 className="display text-xl underline decoration-1 underline-offset-4">{group.group}</h3>
              <ul className="bullets mt-6">
                {group.rows.map((row) => (
                  <li key={row.term}>
                    {row.term}
                    <ul>
                      <li>{row.detail}</li>
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="bar" />

      <section aria-labelledby="publications" className="wrap py-10">
        <h2 id="publications" className={h2}>
          Publications
        </h2>
        <ol className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {publications.map((pub) => (
            <li key={pub.url}>
              <a
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="display text-xl leading-[1.25] underline decoration-1 underline-offset-4"
              >
                {pub.title}
              </a>
              <p className="mt-2 text-ink-3">
                {pub.venue} · {pub.date}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <Image
        src="/images/home/skyline.webp"
        alt="The New York skyline at dusk"
        width={2000}
        height={500}
        sizes="100vw"
        className="h-60 w-full object-cover"
      />

      <section aria-labelledby="projects" className="wrap py-12 text-center">
        <h2 id="projects" className={h2}>
          <Link href="/projects/" className="underline decoration-1 underline-offset-8">
            Projects
          </Link>
        </h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          {projects.map((project) => (
            <li key={project.id}>
              <Link href={`/projects/#${project.id}`} className="tile block">
                <Image
                  src={project.image}
                  alt=""
                  width={project.width}
                  height={project.height}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="aspect-square w-full object-cover"
                />
                <h3 className="display mt-4 text-2xl">{project.title}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="bar" />

      <section aria-labelledby="shop" className="wrap grid items-center gap-x-16 gap-y-8 py-12 md:grid-cols-[20rem_1fr]">
        <div>
          <h2 id="shop" className={h2}>
            My Shop
          </h2>
          <p className="mt-4">
            A place for you to purchase some of my photobooks and prints, in canvas or poster form.
            Thank you for supporting my work.
          </p>
          <a href={links.shop} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">
            my shop
          </a>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {[1, 2, 3].map((n) => (
            <Image
              key={n}
              src={`/images/home/shop-${n}.webp`}
              alt=""
              width={900}
              height={600}
              sizes="(min-width: 768px) 280px, 33vw"
              className="aspect-[3/2] w-full object-cover"
            />
          ))}
        </div>
      </section>
    </>
  );
}
