import Image, { type ImageProps } from "next/image";

type Props = Omit<ImageProps, "src"> & {
  src: string;
};

/** Local placeholder assets include SVG stubs — skip optimizer for those. */
export function PlaceholderImage({ src, alt, ...rest }: Props) {
  const isSvg = src.endsWith(".svg");
  return <Image src={src} alt={alt} unoptimized={isSvg} {...rest} />;
}
