import type { Metadata } from "next";
import Image from "next/image";
import { links } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Goutham Swaminathan.",
};

export default function ContactPage() {
  return (
    <div className="grid items-center gap-x-16 gap-y-10 py-12 sm:py-20 md:grid-cols-2">
      <div>
        <h1 className="display text-[clamp(2.5rem,6vw,4rem)] leading-[1.05]">
          Have any questions? Want to set up a meeting?
        </h1>
        <p className="copy mt-6 text-lg">
          Send me a message with what you’d like to know and I’ll try to get back to you as soon as I
          can. If you’d like to support me and my work, feel free to buy me a coffee below!
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Message me on LinkedIn<span aria-hidden="true">↗</span>
          </a>
          <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            Instagram<span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="mt-12 flex items-center gap-5 border-t-(length:--hairline) border-line pt-8">
          <Image
            src="/images/contact/bmc-qr.png"
            alt="QR code for buymeacoffee.com/gooth"
            width={700}
            height={700}
            sizes="96px"
            className="size-24 rounded-lg bg-white p-1"
          />
          <div>
            <p className="font-medium">Support my work</p>
            <p className="mt-1 text-sm text-ink-2">
              Scan the code or visit{" "}
              <a href={links.coffee} target="_blank" rel="noopener noreferrer" className="link">
                buymeacoffee.com/gooth
              </a>
            </p>
          </div>
        </div>
      </div>
      <Image
        src="/images/contact/skyline.webp"
        alt="The Manhattan skyline at dusk in blue haze"
        width={1600}
        height={1068}
        priority
        sizes="(min-width: 768px) 50vw, 100vw"
        className="photo w-full"
      />
    </div>
  );
}
