const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

export async function fetchPosts() {
  try {
    const response = await fetch(`${BASE_URL}/api/posts`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      console.error('Error fetching posts', response);
      return [];
    }

    return await response.json();
  } catch (error) {
    console.error('Fetch posts failed:', error);
    return [];
  }
}

export async function fetchPostById(id) {
  try {
    const response = await fetch(`${BASE_URL}/api/posts/${id}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      console.error('Error fetching post', response, id);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error('Fetch post failed:', error);
    return null;
  }
}

export async function fetchCurrentUser() {
  try {
    const response = await fetch(`${BASE_URL}/api/user`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      console.error('Error fetching user', response);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error('Fetch user failed:', error);
    return null;
  }
}