import { posts, users } from '@/lib/mock-data';

export async function GET(request, { params }) {
  const { id } = await params;
  const postId = Number(id);

  const post = posts.find((item) => item.id === postId);

  if (!post) {
    return Response.json({ message: 'Post not found' }, { status: 404 });
  }

  const author = users.find((user) => user.id === post.authorId);

  return Response.json({
    ...post,
    author,
  });
}