import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
});

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);

// Users
export const getProfile = () => API.get('/users/profile');
export const updateProfile = (data) => API.put('/users/profile', data);
export const getMyPosts = () => API.get('/users/posts');
export const getBookmarks = () => API.get('/users/bookmarks');

// Posts
export const getPosts = (params) => API.get('/posts', { params });
export const getPost = (id) => API.get(`/posts/${id}`);
export const createPost = (data) => API.post('/posts', data);
export const updatePost = (id, data) => API.put(`/posts/${id}`, data);
export const deletePost = (id) => API.delete(`/posts/${id}`);
export const toggleLike = (id) => API.post(`/posts/${id}/like`);
export const toggleBookmark = (id) => API.post(`/posts/${id}/bookmark`);

// Comments
export const getComments = (postId) => API.get(`/comments/${postId}`);
export const addComment = (postId, data) => API.post(`/comments/${postId}`, data);
export const deleteComment = (commentId) => API.delete(`/comments/${commentId}`);

export default API;
