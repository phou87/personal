# Paul Hou's personal website

Built with [Next.js](https://nextjs.org), [Radix Themes](https://www.radix-ui.com/themes) and [MDX](https://mdxjs.com).

## Development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Writing posts

Each post is a `page.mdx` file in its own folder under `src/app/blog` or `src/app/travel`. Keep a post's photos in the same folder, import them, and render them with the `Photo` component. To list a post on its index page, add it to `POSTS` in that section's `page.tsx`.
