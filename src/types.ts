// --------------------
// User Types
// --------------------

export type User = {
  age: number
  email: string
  id: string
  name: string
  role: string
}

// --------------------
// Pagination & Response Types
// --------------------

export type Pagination = {
  first: number
  prev: number | null
  next: number | null
  last: number
  pages: number
  items: number
}

export type GetUsersResponse = {
  users: User[]
  pagination: Pagination
}

// --------------------
// Query Params Types
// --------------------

export type GetUsersOptions = {
  page?: number
  per_page?: number
}

// --------------------
// Example user object
// --------------------

export const user: User = {
  id: crypto.randomUUID(), // generate id if needed
  name: "Austin",
  email: `${Math.random().toString(36).substring(2)}@gmail.com`,
  age: 27,
  role: "editor"
}

// --------------------
// Post Types
// --------------------
export interface Post {
  id: string
  userId: number
  title: string
  content: string
  likes: number
}

export interface GetPostsOptions {
  page?: number
  per_page?: number
}

export interface GetPostsResponse {
  posts: Post[]
  pagination: {
    first: number | null
    prev: number | null
    next: number | null
    last: number | null
    pages: number
    items: number
  }
}
