import Image, { type StaticImageData } from 'next/image';

interface Props {
  alt: string;
  src: StaticImageData;
}

export function Photo(props: Props) {
  return (
    <Image
      alt={props.alt}
      // 35% of the content column, which stops growing at a 1264px viewport.
      sizes="(min-width: 1264px) 332px, 30vw"
      src={props.src}
      style={{ width: '35%', height: 'auto' }}
    />
  );
}
