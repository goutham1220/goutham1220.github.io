import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { links } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Goutham Swaminathan: Refresh Bolivia, the GOOTH YouTube channel, Language Workouts, and photography.",
};

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Project({
  id,
  title,
  image,
  children,
}: {
  id: string;
  title: string;
  image: { src: string; width: number; height: number; alt: string };
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-x-16 gap-y-8 border-t-(length:--hairline) border-line py-16 md:grid-cols-[20rem_1fr]"
    >
      <div className="md:sticky md:top-24 md:self-start">
        <h2 id={id} className="display text-4xl leading-[1.1]">
          {title}
        </h2>
        <Image {...image} alt={image.alt} sizes="(min-width: 768px) 320px, 100vw" className="photo mt-6 w-full" />
      </div>
      <div className="copy space-y-[1.6em] [&_h3]:text-ink [&_h3]:font-medium [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <header className="py-12 sm:py-20">
        <h1 className="display text-[clamp(2.75rem,8vw,5rem)] leading-[1.02]">Projects</h1>
        <nav aria-label="Projects on this page" className="-mx-2 mt-4 flex flex-wrap text-sm text-ink-3">
          {[
            ["refresh-bolivia", "Refresh Bolivia"],
            ["gooth", "GOOTH"],
            ["language-workouts", "Language Workouts"],
            ["photography", "Photography"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="flex min-h-11 items-center px-2 transition-colors duration-150 hover:text-ink"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <Project
        id="refresh-bolivia"
        title="Refresh Bolivia"
        image={{
          src: "/images/projects/refresh-bolivia.webp",
          width: 1280,
          height: 720,
          alt: "Refresh Bolivia logo",
        }}
      >
        <p>
          <A href="https://www.refreshbolivia.com/">Refresh Bolivia</A> is a 501(c)(3) non-profit
          organization with the goal of improving the state of public health and sanitation in rural
          communities of Cochabamba through hygiene and education initiatives. Starting as a volunteer
          in Summer 2017, I remained involved with Refresh Bolivia for over 6 years as a video editor,
          board member, chapter founder and chapter leader. In August 2022, I was appointed as a
          co-executive director of the organization and have been serving as the head director since
          December 2022.
        </p>
        <p>
          Leading this non-profit organization has helped me develop skills in business management,
          team leadership, public health research, and financial planning. In addition, it has allowed
          me to connect with an incredibly kind and resilient community within the Arbieto
          municipality, and collaborate with on-the-ground organization,{" "}
          <A href="https://www.facebook.com/nuqanchik/">Fundacíon Nuqanchik</A> (FN), to develop and
          fund projects focused on the improvement of our jointly-built community center. Below is a
          list of some of my contributions:
        </p>
        <div>
          <h3>Video editing</h3>
          <ul>
            <li>
              Created 3D model in Revit for proposed community center construction (
              <A href="https://www.youtube.com/watch?v=dHAsmypUL8s">Refresh Bolivia Grant Video 2016</A>)
            </li>
            <li>
              Edited video for Refresh Bolivia’s application to Ford Motor Company Grant Competition in
              2018 (
              <A href="https://www.youtube.com/watch?v=OZQhZiqczto">
                Refresh Bolivia Ford Grant Competition 2018
              </A>
              )
            </li>
            <li>
              Produced 3 animated videos for RB about COVID-19 awareness, with 100K views on{" "}
              <A href="https://www.facebook.com/RefreshBolivia/videos">Facebook</A> (
              <A href="https://youtube.com/playlist?list=PLhHy3jngobzqfDSdcNp2TEywxm6blOnAj&si=pf_F4MtC063v0p91">
                COVID-19 Videos
              </A>
              )
            </li>
            <li>
              Edited video for Refresh Bolivia’s application to 2020 Ford Motor Company Grant
              Competition (
              <A href="https://www.youtube.com/watch?v=2pkek4KqZII">
                Refresh Bolivia Ford Grant Competition 2020 Submission
              </A>
              )
            </li>
          </ul>
        </div>
        <div>
          <h3>Chapter work</h3>
          <ul>
            <li>
              Initially founded{" "}
              <A href="https://instagram.com/refreshboliviaroc/">Rochester chapter of Refresh Bolivia</A>{" "}
              in 2021, serving as nascent chapter leader (
              <A href="https://www.refreshbolivia.com/chapters">RB Rochester</A>)
            </li>
            <li>
              Assisted in grant submissions and fundraising efforts as part of the executive board
              (2020–2021)
            </li>
            <li>Appointed two co-chapter leaders in Fall 2023 to take over chapter operations</li>
            <li>Increased chapter membership: 0 → 5</li>
            <li>
              Led the development of a comprehensive update to our organization website (
              <A href="https://refreshbolivia.wixsite.com/refreshbolivia">old</A> →{" "}
              <A href="https://www.refreshbolivia.com/">new</A>)
            </li>
          </ul>
        </div>
        <div>
          <h3>Directorship</h3>
          <ul>
            <li>
              Began as one of three{" "}
              <A href="https://www.refreshbolivia.com/about">co-executive directors</A> in August 2022,
              taking over as head director in December 2022
            </li>
            <li>
              Successfully provided $15K in emergency funding to FN for center maintenance, medical
              care assistance for families in need, and salary payments, plus $5K for construction work
              (ceiling replacement)
            </li>
            <li>
              Led a <A href="https://www.refreshbolivia.com/projects/j-term-2024">volunteer trip</A>{" "}
              with 2 Harvard students and 20+ high schoolers from Hughes Schools in{" "}
              <A href="https://web.hughesschools.org/">Cochabamba</A> to do hands-on work at our center
              (cement pouring for driveway and exterior curb, ceiling tile removal, tree planting,
              needs assessment and interviews with FN department heads)
            </li>
          </ul>
        </div>
      </Project>

      <Project
        id="gooth"
        title="GOOTH"
        image={{
          src: "/images/projects/gooth.webp",
          width: 1400,
          height: 933,
          alt: "Goutham in a graduation portrait",
        }}
      >
        <p>
          <A href={links.youtube}>GOOTH</A> is a YouTube channel that I began in 2017 during my
          sophomore year of high school. I had created it with the purpose of showcasing my journey in
          filmmaking and video editing, and initially began uploading videos related to magic and
          cardistry. After joining the University of Rochester, I began making cinematic videos
          documenting my life at college. Within a few weeks of uploading my first video on campus, I
          began amassing hundreds of views and numerous comments from prospective students who thanked
          me for showcasing my college experience when the availability of such videos was fairly
          sparse.
        </p>
        <p>
          During the coronavirus pandemic, I continued to produce videos about various aspects of
          college life and continued to have my viewership grow. I eventually began receiving emails
          from small brands asking me to review their products, and began exploring the genre of
          product reviews and brand collaborations. I have worked with brands like Ana Luisa Jewelry,
          Foxnovo, FeiyuTech, MPow, and Bestisan. I eventually became the main video editor for the
          Hajim School of Engineering during my senior year, producing the Full Spectrium Interview
          Series for 2023. My channel continues to be a resource for students interested in the
          University of Rochester and curious buyers of technology gadgets, as well as a time capsule
          of my journey through filmmaking.
        </p>
        <div>
          <h3>College v-logs</h3>
          <ul>
            <li>
              Published “A College Day in my Life at the University of Rochester” in January 2020 (17K
              lifetime views, 375+ likes, 50+ comments)
            </li>
            <li>
              Published{" "}
              <A href="https://www.youtube.com/watch?v=MqcuBaTNO6U">
                5 REASONS Why I Picked URochester [and YOU Should TOO (Maybe…)!]
              </A>{" "}
              in March 2020 (35K lifetime views, 700+ likes, 100+ comments)
            </li>
            <li>
              Created 28 total videos related to college life, advice and study tips, totalling 100K
              views. Videos were often showcased by student clubs to incoming freshmen; met with 20+
              incoming freshmen and parents about individual college admission advice
            </li>
          </ul>
        </div>
        <div>
          <h3>Brand collaborations & reviews</h3>
          <ul>
            <li>
              Collaborated with Ana Luisa Jewelry, Foxnovo, FeiyuTech, Hohem, MPow, and Bestisan on
              product review videos
            </li>
            <li>
              Averaged ~5K views per review video, and received positive feedback about my video style
              and review content. Maintained integrity over creating unbiased reviews and being
              transparent over receipt of review units, when applicable
            </li>
            <li>
              Used reviews and unboxings to showcase my interests, and learned about the specifics of
              product-based filmmaking
            </li>
          </ul>
        </div>
        <div>
          <h3>Freelance work</h3>
          <ul>
            <li>
              Served as a pro-bono freelance photographer beginning in high school, using a Sony a6300
              with a 16–50mm f/4.5–5.6 kit lens. Primarily photographed school events for student clubs
            </li>
            <li>
              Created a <A href="https://www.youtube.com/watch?v=8WyDpuUrdbY">mini-documentary</A> in
              2019 about a local bakery with 100 years of history. Shot with Sony a6300 and Sony 50mm
              f/1.8
            </li>
            <li>
              Served as a freelance on-campus event photographer and videographer for the
              Yellowjackets, Midnight Ramblers, Vocal Point, and Trebellious a cappella groups from
              2022 to 2023
            </li>
            <li>Worked as video editor for HSE from October 2022 to May 2023</li>
          </ul>
        </div>
      </Project>

      <Project
        id="language-workouts"
        title="Language Workouts"
        image={{
          src: "/images/projects/language-workouts.webp",
          width: 1600,
          height: 765,
          alt: "Screenshot of the Language Workouts homepage by Sabaash",
        }}
      >
        <p>
          <A href="https://startspeaking.org/">Language Workouts</A> began as a suite of web
          applications, created by <A href="https://akshayswaminathan.com">Akshay Swaminathan</A> and
          developed in collaboration with{" "}
          <A href="https://www.linkedin.com/in/sam-natarajan-b5b333/">Sam Natarajan</A> and me, to aid
          language learners in developing practical and native fluency. Currently, it exists as the
          flagship platform of <A href="https://sabaash.com/">Sabaash LLC</A> to help accelerate the
          path to conversational fluency for anyone interested in learning a new language.
        </p>
        <div>
          <h3>From the website</h3>
          <p className="mt-3">
            Spoken fluency = Knowledge + Muscle memory. Speaking a foreign language fluently requires
            1) knowledge, the vocabulary and grammar to form sentences, and 2) muscle memory, the
            connection between your brain and mouth that allows you to say the strange new sounds of a
            foreign language out loud, with good pronunciation and at conversational speed. Most people
            don’t spend enough time building muscle memory, and that’s why we built Language Workouts.
          </p>
        </div>
        <p>More coming soon…</p>
      </Project>

      <Project
        id="photography"
        title="My Photography Journey"
        image={{
          src: "/images/projects/kodachrome.webp",
          width: 1400,
          height: 1049,
          alt: "A grid of twelve mounted Kodachrome slides",
        }}
      >
        <p>
          A <A href={links.instagram}>timeline</A> of my various interests in photography,
          videography, and cinematography. Since getting my first mirrorless camera in 2018, I have
          had the privilege of growing my physical collection of photo/video equipment and digital
          collection of passion projects over the years. You can find some of my best work in the{" "}
          <Link href="/gallery/">gallery</Link> and <A href={links.shop}>shop</A>, as well as my{" "}
          <A href={links.instagram}>Instagram</A>. More to come…
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/gallery/" className="btn btn-primary">
            View the gallery
          </Link>
        </div>
      </Project>
    </>
  );
}
