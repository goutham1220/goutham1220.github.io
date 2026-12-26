import Image from "next/image";
import Link from "next/link";
import { interests, links, projects, publications, site, skills } from "@/data/site";

const delay = (ms: number, rise = 10) =>
  ({ "--delay": `${ms}ms`, "--rise": `${rise}px` }) as React.CSSProperties;

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="display text-3xl leading-[1.15] sm:text-4xl">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-10 pt-12 sm:pt-20 md:grid-cols-[1fr_20rem] md:gap-16">
        <div>
          <h1 className="display intro text-[clamp(2.75rem,8vw,5rem)] leading-[1.02]" style={delay(0, 12)}>
            {site.name}
          </h1>
          <p className="eyebrow intro mt-5" style={delay(80, 8)}>
            {site.tagline.replaceAll(" | ", " · ")}
          </p>
          <div className="copy intro mt-8 space-y-[1.6em] text-lg" style={delay(140, 8)}>
            <p>
              I am a graduate of the University of Rochester, with a BA in data science and minors in
              computer science and epidemiology. I hope to learn more about the disparities that
              underlie our health systems and how to best help the communities affected by them. I am
              a passionate and hard-working data science professional and am excited to use what I
              learn on my journey to make a positive impact through data-driven research.
            </p>
          </div>
          <div className="intro mt-8 flex flex-wrap items-center gap-3" style={delay(200, 6)}>
            <Link href="/projects/" className="btn btn-primary">
              See my projects
            </Link>
            <Link href="/contact/" className="btn btn-secondary">
              Contact me
            </Link>
          </div>
        </div>
        <Image
          src="/images/home/portrait.webp"
          alt="Goutham Swaminathan smiling on a hiking trail in a green valley"
          width={960}
          height={1280}
          priority
          sizes="(min-width: 768px) 320px, 100vw"
          className="photo intro mx-auto w-full max-w-sm md:max-w-none"
          style={delay(140, 0)}
        />
      </section>

      <section aria-labelledby="about" className="mt-24 grid gap-x-16 gap-y-6 md:grid-cols-[14rem_1fr]">
        <SectionHeading id="about">About this site</SectionHeading>
        <div className="copy space-y-[1.6em]">
          <p>
            This website is a collection of my work and personal projects covering a variety of my
            interests over the years. Some of these include:
          </p>
          <ul className="flex flex-wrap gap-x-2 gap-y-1 text-ink">
            {interests.map((interest, i) => (
              <li key={interest}>
                {interest}
                {i < interests.length - 1 && (
                  <span aria-hidden="true" className="ml-2 text-ink-3">
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p>
            If you’re interested in seeing some of my work, feel free to visit my{" "}
            <Link href="/projects/">projects</Link> page. If you’re interested in purchasing some of my
            prints, canvases, or photobooks, feel free to visit my{" "}
            <a href={links.shop} target="_blank" rel="noopener noreferrer">
              shop
            </a>
            . And if you’d like to contact me or support me in any way, visit my{" "}
            <Link href="/contact/">contact</Link> page.
          </p>
          <p>Thanks for visiting!</p>
        </div>
      </section>

      <Image
        src="/images/home/landscape.webp"
        alt="Aerial view of a mountain lake surrounded by forest"
        width={2000}
        height={1128}
        sizes="(min-width: 1152px) 1088px, 100vw"
        className="photo mt-24 w-full"
      />

      <section aria-labelledby="skills" className="mt-24">
        <SectionHeading id="skills">My skills</SectionHeading>
        <div className="mt-10 space-y-12">
          {skills.map((group) => (
            <div key={group.group} className="grid gap-x-16 gap-y-3 md:grid-cols-[14rem_1fr]">
              <h3 className="eyebrow pt-3.5">{group.group}</h3>
              <dl className="divide-y-(length:--hairline) divide-line border-y-(length:--hairline) border-line">
                {group.rows.map((row) => (
                  <div key={row.term} className="grid gap-x-8 gap-y-1 py-3 sm:grid-cols-[13rem_1fr]">
                    <dt className="font-medium">{row.term}</dt>
                    <dd className="text-ink-2">{row.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="publications" className="mt-24 grid gap-x-16 gap-y-6 md:grid-cols-[14rem_1fr]">
        <SectionHeading id="publications">Publications</SectionHeading>
        <ol className="divide-y-(length:--hairline) divide-line border-y-(length:--hairline) border-line">
          {publications.map((pub) => (
            <li key={pub.url} className="py-4">
              <a href={pub.url} target="_blank" rel="noopener noreferrer" className="link font-medium text-pretty">
                {pub.title}
              </a>
              <p className="mt-1 text-sm text-ink-3">
                {pub.venue} · {pub.date}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="projects" className="mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <SectionHeading id="projects">Projects</SectionHeading>
          <Link href="/projects/" className="link text-sm">
            All projects
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {projects.map((project) => (
            <li key={project.id}>
              <Image
                src={project.image}
                alt=""
                width={project.width}
                height={project.height}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="photo aspect-[16/9] w-full object-cover"
              />
              <h3 className="mt-4 text-lg font-medium">
                <Link href={`/projects/#${project.id}`} className="link">
                  {project.title}
                </Link>
              </h3>
              <p className="copy mt-1.5">{project.blurb}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="shop" className="mt-24 grid items-center gap-x-16 gap-y-8 md:grid-cols-[14rem_1fr]">
        <div>
          <SectionHeading id="shop">My shop</SectionHeading>
          <p className="copy mt-4">
            A place for you to purchase some of my photobooks and prints, in canvas or poster form.
            Thank you for supporting my work.
          </p>
          <a href={links.shop} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-6">
            Shop prints on Darkroom<span aria-hidden="true">↗</span>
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
              className="photo aspect-[3/2] w-full object-cover"
            />
          ))}
        </div>
      </section>
    </>
  );
}
