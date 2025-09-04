import type { GetPostsOptions, GetPostsResponse, GetUsersOptions, GetUsersResponse, Post, User } from "./types"

const BASE_URL = "https://json-server-hosting-798r.onrender.com"

// --------------------
// GET Users
// --------------------
export const getUsers = async (
  options: GetUsersOptions = {}
): Promise<GetUsersResponse> => {
  const { page = 1, per_page = 10 } = options

  const params = new URLSearchParams({
    _page: page.toString(),
    _per_page: per_page.toString(),
  })

  const res = await fetch(`${BASE_URL}/users?${params.toString()}`)
  if (!res.ok) {
    let errorMessage = `Failed to fetch users: ${res.status} ${res.statusText}`
    try {
      const errJson = await res.json()
      errorMessage = errJson.message ?? errorMessage
    } catch {
      /* no json error body */
    }
    throw new Error(errorMessage)
  }

  const json = await res.json()
  console.log(json)

  return {
    users: json.data, // API returns `data` array
    pagination: {
      first: json.first,
      prev: json.prev,
      next: json.next,
      last: json.last,
      pages: json.pages,
      items: json.items,
    },
  }
}

// --------------------
// CREATE User
// --------------------
export const createUser = async (
  user: Omit<User, "id">
): Promise<User> => {
  const res = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  })

  if (!res.ok) {
    throw new Error(`Failed to create user: ${res.status} ${res.statusText}`)
  }

  return res.json()
}

// --------------------
// DELETE User
// --------------------
export const deleteUser = async (id: string): Promise<void> => {
  const res = await fetch(`${BASE_URL}/users/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) {
    throw new Error(`Failed to delete user: ${res.status} ${res.statusText}`)
  }
}

// DELETE --> /rest/user/${id}
// POST --> /rest/users (name & email in body)
// GET --> /rest/users



// --------------------
// GET Posts by Pagination
// --------------------
export const getPaginatedPosts = async (
  options: GetPostsOptions = {}
): Promise<GetPostsResponse> => {
  const { page = 1, per_page = 10 } = options

  const params = new URLSearchParams({
    _page: page.toString(),
    _per_page: per_page.toString(),
  })

  const res = await fetch(`${BASE_URL}/posts5000?${params.toString()}`)
  if (!res.ok) {
    let errorMessage = `Failed to fetch posts: ${res.status} ${res.statusText}`
    try {
      const errJson = await res.json()
      errorMessage = errJson.message ?? errorMessage
    } catch {
      /* no json error body */
    }
    throw new Error(errorMessage)
  }

  const json = await res.json()
  console.log("the data" ,json)

  return {
    posts: json.data as Post[], // API returns `data` array
    pagination: {
      first: json.first,
      prev: json.prev,
      next: json.next,
      last: json.last,
      pages: json.pages,
      items: json.items,
    },
  }
}

// --------------------
// GET All Posts in one go
// --------------------
export const getInfinitePosts = async (): Promise<Post[]> => {
  const res = await fetch(`${BASE_URL}/posts5000`);
  if (!res.ok) {
    let errorMessage = `Failed to fetch posts: ${res.status} ${res.statusText}`;
    try {
      const errJson = await res.json();
      errorMessage = errJson.message ?? errorMessage;
    } catch {
      /* no JSON error body */
    }
    throw new Error(errorMessage);
  }

  const json = await res.json();
  console.log("Fetched all posts:", json);

  // Assuming the API returns an array directly
  return json as Post[];
};
