import { posts, users } from '@/lib/mock-data';

export async function GET() {
  const postsWithAuthors = posts.map((post) => {
    const author = users.find((user) => user.id === post.authorId);

    return {
      ...post,
      author,
    };
  });

  return Response.json(postsWithAuthors);
}