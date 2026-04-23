export const currentUser = {
  id: 1,
  firstName: 'Diego',
  lastName: 'Rodriguez',
  username: 'diegomichelle96',
  email: 'diegomichelle96@outlook.com',
  avatarUrl: 'https://i.pravatar.cc/150?img=12',
  bio: 'This is my bio.',
  location: 'Guadalajara, MX',
  friendIds: [2, 3],
};

export const users = [
  currentUser,
  {
    id: 2,
    firstName: 'Juanita',
    lastName: 'Perez',
    username: 'juanitaperez',
    email: 'juanitaperez@outlook.com',
    avatarUrl: 'https://i.pravatar.cc/150?img=32',
    bio: 'This is my bio.',
    location: 'Sinaloa, MX',
    friendIds: [1],
  },
  {
    id: 3,
    firstName: 'Juana',
    lastName: 'De Arco',
    username: 'juanadearch',
    email: 'juanadearch@outlook.com',
    avatarUrl: 'https://i.pravatar.cc/150?img=45',
    bio: 'This is my bio.',
    location: 'Veracruz, MX',
    friendIds: [1],
  },
];

export const posts = [
  {
    id: 1,
    authorId: 2,
    content: 'Fui a la playa hoy.',
    createdAt: '2026-04-23T09:00:00.000Z',
  },
  {
    id: 2,
    authorId: 3,
    content: 'Fui al malecon hoy.',
    createdAt: '2026-04-22T16:30:00.000Z',
  },
];