const themeBtn = document.getElementById("theme-btn");
const body = document.body;

// Theme Toggle Logic
themeBtn.addEventListener("click", () => {
  body.classList.toggle("dark-theme");
  const isDark = body.classList.contains("dark-theme");
  themeBtn.innerHTML = isDark
    ? `<i class="fas fa-sun"></i> LIGHT`
    : `<i class="fas fa-moon"></i> DARK`;
});

async function fetchProfile() {
  const user = document.getElementById("username").value;
  const errorMsg = document.getElementById("error-msg");
  const card = document.getElementById("profile-card");

  if (!user) return;

  try {
    const response = await fetch(`https://api.github.com/users/${user}`);
    if (!response.ok) throw new Error();
    const data = await response.json();

    // Update UI
    document.getElementById("avatar").src = data.avatar_url;
    document.getElementById("full-name").innerText = data.name || data.login;
    document.getElementById("user-login").innerText = `@${data.login}`;
    document.getElementById("bio").innerText =
      data.bio || "This profile has no bio";
    document.getElementById("repo-count").innerText = data.public_repos;
    document.getElementById("followers").innerText = data.followers;
    document.getElementById("following").innerText = data.following;

    // Level 2 Formatting: Date
    const dateObj = new Date(data.created_at);
    document.getElementById("join-date").innerText =
      `Joined ${dateObj.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`;

    // Fetch Repos
    const repoRes = await fetch(data.repos_url + "?sort=created&per_page=5");
    const repos = await repoRes.json();
    const grid = document.getElementById("repo-grid");
    grid.innerHTML = repos
      .map(
        (repo) =>
          `<a href="${repo.html_url}" target="_blank" class="repo-tag">${repo.name}</a>`,
      )
      .join("");

    errorMsg.classList.add("hidden");
    card.classList.remove("hidden");
  } catch (err) {
    errorMsg.classList.remove("hidden");
    card.classList.add("hidden");
  }
}
document.getElementById("search-btn").addEventListener("click", fetchProfile);
