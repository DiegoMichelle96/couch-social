import { currentUser, users, posts } from '@/lib/mock-data';

export async function GET() {
  const friends = users.filter((user) => currentUser.friendIds.includes(user.id));
  const userPosts = posts.filter((post) => post.authorId === currentUser.id);

  return Response.json({
    ...currentUser,
    friends,
    postCount: userPosts.length,
    friendCount: friends.length,
  });
}