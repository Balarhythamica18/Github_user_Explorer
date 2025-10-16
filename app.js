// --- DOM Elements ---
const usernameInput = document.getElementById("usernameInput");
const searchBtn = document.getElementById("searchBtn");
const loadingMessage = document.getElementById("loadingMessage");
const errorSection = document.getElementById("errorSection");
const errorText = document.getElementById("errorText");
const tryAgainBtn = document.getElementById("tryAgainBtn");
const userProfileCard = document.getElementById("userProfileCard");

function showLoading() {
  loadingMessage.classList.remove("hidden");
}
function hideLoading() {
  loadingMessage.classList.add("hidden");
}
function showError(msg) {
  errorText.textContent = msg;
  errorSection.classList.remove("hidden");
}
function hideError() {
  errorSection.classList.add("hidden");
}

// --- Main Search ---
async function handleSearch() {
  const username = usernameInput.value.trim();
  if (!username) {
    showError("Please enter a GitHub username!");
    return;
  }

  hideError();
  showLoading();

  try {
    const [user, repos, events, followers, following, orgs] = await Promise.all([
      getGitHubUser(username),
      getUserRepositories(username),
      getUserEvents(username),
      getUserFollowers(username),
      getUserFollowing(username),
      getUserOrganizations(username)
    ]);

    displayUserProfile(user);
    displayRepositories(repos);
    displayRecentActivity(events);
    displayFollowers(followers);
    displayFollowing(following);
    displayOrganizations(orgs);
  } catch (err) {
    showError(err.message || "Failed to load user data.");
  } finally {
    hideLoading();
  }
}

// --- Display Functions ---
function displayUserProfile(user) {
  userProfileCard.classList.remove("hidden");
  document.getElementById("userAvatar").src = user.avatar_url;
  document.getElementById("userName").textContent = user.name || "No name";
  document.getElementById("userUsername").textContent = `@${user.login}`;
  document.getElementById("userBio").textContent = user.bio || "No bio available";
  document.getElementById("userCompany").textContent = user.company || "Not specified";
  document.getElementById("userLocation").textContent = user.location || "Not specified";
  document.getElementById("userBlog").textContent = user.blog || "No website";
  document.getElementById("userBlog").href = user.blog ? (user.blog.startsWith("http") ? user.blog : `https://${user.blog}`) : "#";
  document.getElementById("userJoined").textContent = formatDate(user.created_at);
  document.getElementById("repoCount").textContent = user.public_repos;
  document.getElementById("followerCount").textContent = user.followers;
  document.getElementById("followingCount").textContent = user.following;
}

function displayRepositories(repos) {
  const container = document.getElementById("repositoriesContainer");
  container.classList.remove("hidden");
  container.innerHTML = repos.length
    ? repos.map(r => `<div class="repo-card"><a href="${r.html_url}" target="_blank">${r.name}</a> ★ ${r.stargazers_count}</div>`).join("")
    : "<p>No repositories found.</p>";
}

function displayRecentActivity(events) {
  const container = document.getElementById("activityContainer");
  container.classList.remove("hidden");
  container.innerHTML = events.length
    ? events.map(e => `<p>${e.type} in <strong>${e.repo.name}</strong> (${formatDate(e.created_at)})</p>`).join("")
    : "<p>No recent activity found.</p>";
}

function displayFollowers(followers) {
  const container = document.getElementById("followersContainer");
  container.innerHTML = followers.length
    ? followers.map(f => `<a href="${f.html_url}" target="_blank"><img src="${f.avatar_url}" title="${f.login}" class="avatar-small"></a>`).join("")
    : "<p>No followers</p>";
}

function displayFollowing(following) {
  const container = document.getElementById("followingContainer");
  container.innerHTML = following.length
    ? following.map(f => `<a href="${f.html_url}" target="_blank"><img src="${f.avatar_url}" title="${f.login}" class="avatar-small"></a>`).join("")
    : "<p>Not following anyone</p>";
}

function displayOrganizations(orgs) {
  const container = document.getElementById("organizationsContainer");
  container.classList.remove("hidden");
  container.innerHTML = orgs.length
    ? orgs.map(o => `<img src="${o.avatar_url}" title="${o.login}" class="avatar-small">`).join("")
    : "<p>No organizations</p>";
}

// --- Event Listeners ---
searchBtn.addEventListener("click", handleSearch);
tryAgainBtn.addEventListener("click", () => {
  hideError();
  usernameInput.focus();
});
