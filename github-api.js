// --- GitHub API Wrapper ---
const BASE_URL = "https://api.github.com";

// Handle common HTTP errors
function handleAPIError(response) {
  if (response.status === 404) throw new Error("User not found!");
  if (response.status === 403) throw new Error("Rate limit exceeded. Try again later.");
  if (!response.ok) throw new Error(`HTTP Error ${response.status}`);
}

// Format dates
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

// Fetch helper
async function fetchJSON(url) {
  const res = await fetch(url);
  handleAPIError(res);
  return res.json();
}

// --- API Calls ---
async function getGitHubUser(username) {
  return fetchJSON(`${BASE_URL}/users/${username}`);
}

async function getUserRepositories(username) {
  return fetchJSON(`${BASE_URL}/users/${username}/repos?per_page=100&sort=updated`);
}

async function getUserFollowers(username) {
  return fetchJSON(`${BASE_URL}/users/${username}/followers?per_page=100`);
}

async function getUserFollowing(username) {
  return fetchJSON(`${BASE_URL}/users/${username}/following?per_page=100`);
}

async function getUserEvents(username) {
  const events = await fetchJSON(`${BASE_URL}/users/${username}/events/public?per_page=50`);
  return events.slice(0, 10);
}

async function getUserOrganizations(username) {
  return fetchJSON(`${BASE_URL}/users/${username}/orgs`);
}
