// Update this URL to your deployed Cloudflare Worker URL
// For local development with wrangler dev, use your machine's local IP
const API_BASE_URL = 'https://todo-api.007jamesbondkamau.workers.dev';

export const api = {
  // Fetch all todos
  async getTodos() {
    const res = await fetch(`${API_BASE_URL}/api/todos`);
    if (!res.ok) throw new Error('Failed to fetch todos');
    return res.json();
  },

  // Create a new todo
  async createTodo({ title, description = '', image_url = null }) {
    const res = await fetch(`${API_BASE_URL}/api/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, image_url }),
    });
    if (!res.ok) throw new Error('Failed to create todo');
    return res.json();
  },

  // Update an existing todo
  async updateTodo(id, updates) {
    const res = await fetch(`${API_BASE_URL}/api/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!res.ok) throw new Error('Failed to update todo');
    return res.json();
  },

  // Delete a todo
  async deleteTodo(id) {
    const res = await fetch(`${API_BASE_URL}/api/todos/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete todo');
    return res.json();
  },

  // Upload an image
  async uploadImage(imageUri) {
    const formData = new FormData();

    const filename = imageUri.split('/').pop();
    const match = /\.(\w+)$/.exec(filename);
    const type = match ? `image/${match[1]}` : 'image/jpeg';

    formData.append('image', {
      uri: imageUri,
      name: filename,
      type,
    });

    const res = await fetch(`${API_BASE_URL}/api/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) throw new Error('Failed to upload image');
    return res.json();
  },

  // Get full image URL
  getImageUrl(path) {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `${API_BASE_URL}${path}`;
  },
};
