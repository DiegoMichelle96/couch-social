# Couchsurfing Frontend Exercise

This project is a simple social web application built with Next.js. It includes a basic feed, post detail view, and a user profile page.

## Features

- User-centric profile view
- Feed displaying mock posts from friends
- Post detail view
- Mock API using Next.js route handlers
- Simple and clear data structures for users, posts, and friendships

## Tech Stack

- Next.js (App Router)
- React
- CSS Modules

## Data Modeling

The app uses simple mock data structures to simulate a real-world scenario:

- Users contain basic profile information and a list of friend IDs
- Posts reference authors via `authorId`

## Approach

The goal of this exercise was to keep the implementation simple, readable, and aligned with the requested scope.

- Data is mocked locally and exposed through API routes
- Pages fetch data using server-side rendering
- Components are kept small and focused
- Styling is minimal and consistent using CSS modules and global variables

## Assumptions

- There is a single logged-in user (`currentUser`)
- No real authentication or persistence is required
- Posts and users are static mock data

## What I would improve next

- Add create post functionality (maybe pushing info to existing mocked data)
- Add comments and interactions
- Improve loading and error states
- Add tests (unit and integration)
- Enhance responsive behavior

## Environment Variables (optional)

Create a `.env.local` file in the root with:

```bash
BASE_URL=http://localhost:3000
```
If not provided, the app will assume http://localhost:3000 by default.

## Getting Started

You should see the project running on http://localhost:3000 after executing the following commands:

```bash
npm install
npm run dev
```
