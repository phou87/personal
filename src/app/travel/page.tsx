import { Post } from '../components/post';
import puertoRicoLawn from './dominican-republic-puerto-rico/puerto-rico-lawn.jpeg';

const POSTS = [
  {
    thumbnail: puertoRicoLawn,
    title: 'Island Hopping in the Dominican Republic and Puerto Rico',
    url: 'dominican-republic-puerto-rico',
  },
];

export default function Travel() {
  return POSTS.map((post) => (
    <Post
      key={post.title}
      thumbnail={post.thumbnail}
      title={post.title}
      url={`/travel/${post.url}`}
    />
  ));
}
