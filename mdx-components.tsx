import { Link as RadixLink } from '@radix-ui/themes';
import type { MDXComponents } from 'mdx/types';
import NextLink from 'next/link';

import { P } from '@/app/components/mdx/p';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    a: ({ href = '', children }) => (
      <RadixLink asChild underline="always">
        <NextLink href={href}>{children}</NextLink>
      </RadixLink>
    ),
    p: P,
    ...components,
  };
}
