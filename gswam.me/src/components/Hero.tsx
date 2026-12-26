import Image from "next/image";

export function Hero({
  image,
  video,
  alt = "",
  className = "",
  children,
}: {
  image: string;
  video?: string;
  alt?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`hero ${className}`}>
      <Image src={image} alt={alt} fill priority sizes="100vw" className="hero-media" />
      {video && <video className="hero-media" src={video} poster={image} autoPlay muted loop playsInline />}
      <div>{children}</div>
    </section>
  );
}
