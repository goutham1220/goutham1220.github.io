import type { Metadata } from "next";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { links } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Goutham Swaminathan.",
};

export default function ContactPage() {
  return (
    <Hero image="/images/contact/skyline.webp" className="min-h-svh">
      <div className="mx-auto grid max-w-4xl items-center gap-x-20 gap-y-10 md:grid-cols-2">
        <div>
          <h1 className="display text-[clamp(1.9rem,4vw,2.2rem)] leading-[1.25]">
            Have any questions?
            <br />
            Want to set up a meeting?
          </h1>
          <p className="mx-auto mt-10 max-w-sm">
            Send me a message with what you’d like to know and I’ll try to get back to you as soon as
            I can. If you’d like to support me and my work, feel free to buy me a coffee below!
          </p>
        </div>
        <div className="flex flex-col items-center gap-6">
          <a href={links.coffee} target="_blank" rel="noopener noreferrer">
            <Image
              src="/images/contact/bmc-qr.png"
              alt="QR code for buymeacoffee.com/gooth"
              width={700}
              height={700}
              sizes="208px"
              className="size-52 bg-white"
            />
          </a>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              message me on LinkedIn
            </a>
            <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </Hero>
  );
}
