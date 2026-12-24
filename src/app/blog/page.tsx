import { Post } from '../components/post';
import michiganFootball from './michigan-football/michigan-football.jpeg';

const POSTS = [
  {
    thumbnail: michiganFootball,
    title: 'Living as a Michigan Football Fan',
    url: 'michigan-football',
  },
];

export default function Blog() {
  return POSTS.map((post) => (
    <Post
      key={post.title}
      thumbnail={post.thumbnail}
      title={post.title}
      url={`/blog/${post.url}`}
    />
  ));
}
