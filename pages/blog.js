import { getPosts } from '../api/posts'

export default function Blog({ posts }) {
  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}

export async function getServerSideProps() {
  return { props: { posts: await getPosts() } }
}
