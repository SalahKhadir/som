import Image from "next/image";

export function SomLogo({
  width,
  alt = "",
  eager = false,
}: {
  width: number;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <Image
      className="som-logo"
      src="/branding/logos/logo_BlackBG_web.png"
      alt={alt}
      width={width}
      height={Math.round((width * 695) / 2000)}
      loading={eager ? "eager" : "lazy"}
    />
  );
}
