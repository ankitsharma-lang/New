import { getPosts } from '../lib/contentful';

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold underline mb-6">Welcome Ankit! This is your Contentful-powered Next.js site!</h1>
      <h2 className="text-2xl font-semibold mb-4">Blog Posts from Contentful</h2>
      {posts.map(post => (
        <article key={post.sys.id} className="mb-8 border-b pb-4">
          <h3 className="text-xl font-semibold">{post.fields.title}</h3>
          <p className="text-gray-600">{post.fields.description}</p>
        </article>
      ))}
    </main>
  );
}