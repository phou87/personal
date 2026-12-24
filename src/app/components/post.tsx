import { Card, Flex, Heading } from '@radix-ui/themes';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';

interface Props {
  thumbnail: StaticImageData;
  title: string;
  url: string;
}

export function Post(props: Props) {
  return (
    <Link href={props.url}>
      <Card>
        <Flex gap="3">
          <Image
            alt="Post thumbnail"
            height="100"
            src={props.thumbnail}
            width="100"
          />
          <Heading>{props.title}</Heading>
        </Flex>
      </Card>
    </Link>
  );
}
