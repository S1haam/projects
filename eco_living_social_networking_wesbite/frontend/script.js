//  function to show inline messages in the top-right #message-box
// text: message to display
// isError: boolean, true if message is an error
function showMessage(text, isError = false) {
  const box = document.getElementById("message-box");
  box.textContent = text;
  box.classList.toggle("error", isError);
  box.classList.remove("hidden");

  // hide message automatically after 3 seconds
  setTimeout(() => box.classList.add("hidden"), 3000);
}

//  function to show a single section and hide all others
function showSection(section) {
  document.querySelectorAll("main section").forEach((sec) => {
    sec.classList.add("hidden");
  });
  section.classList.remove("hidden");
}

// section references
const publicHomeSection = document.getElementById("public-home-section");
const loginSection = document.getElementById("login-section");
const signupSection = document.getElementById("signup-section");
const createPostSection = document.getElementById("create-post-section");
const feedSection = document.getElementById("feed-section");
const searchPostsSection = document.getElementById("search-posts-section");
const findUsersSection = document.getElementById("find-users-section");
const profileSection = document.getElementById("profile-section");

// navigation buttons
const navHome = document.getElementById("nav-home");
const navCreate = document.getElementById("nav-create");
const navFeed = document.getElementById("nav-feed");
const navSearchPosts = document.getElementById("nav-search-posts");
const navFindUsers = document.getElementById("nav-find-users");
const navProfile = document.getElementById("nav-profile");
const navLogin = document.getElementById("nav-login");

// forms
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const postForm = document.getElementById("post-form");

// containers
const feedContainer = document.getElementById("feed-container");
const postSearchResults = document.getElementById("post-search-results");
const userSearchResults = document.getElementById("user-search-results");
const profileStats = document.getElementById("profile-stats");
const profileFollowing = document.getElementById("profile-following");
const profileFollowers = document.getElementById("profile-followers");

// check if user is logged in and update navbar accordingly
async function checkLogin() {
  const res = await fetch("/M01036513/login");
  const data = await res.json();

  if (data.loggedIn) {
    navLogin.textContent = "logout";
  } else {
    navLogin.textContent = "login";
  }

  showSection(publicHomeSection);
}

// helper function to block pages for non-logged-in users
async function requireLogin(targetSection) {
  const res = await fetch("/M01036513/login");
  const data = await res.json();

  if (!data.loggedIn) {
    showMessage("you must login to access this page", true);
    showSection(loginSection);
    return false;
  }

  showSection(targetSection);
  return true;
}

// navigation button behaviour
navHome.onclick = () => showSection(publicHomeSection);

navCreate.onclick = async () => {
  await requireLogin(createPostSection);
};

navFeed.onclick = async () => {
  if (await requireLogin(feedSection)) loadFeed();
};

navSearchPosts.onclick = async () => {
  if (await requireLogin(searchPostsSection)) {
    postSearchResults.innerHTML = "";
  }
};

navFindUsers.onclick = async () => {
  if (await requireLogin(findUsersSection)) {
    userSearchResults.innerHTML = "";
  }
};

navProfile.onclick = async () => {
  if (await requireLogin(profileSection)) loadProfile();
};

navLogin.onclick = async () => {
  const res = await fetch("/M01036513/login");
  const data = await res.json();

  if (data.loggedIn) {
    await fetch("/M01036513/login", { method: "DELETE" });
    showMessage("logged out successfully");
    checkLogin();
  } else {
    showSection(loginSection);
  }
};

// login form submission
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value.trim();

  // simple client-side check for empty fields
  if (!username || !password) {
    showMessage("Fill in all fields", true);
    return;
  }

  const res = await fetch("/M01036513/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const data = await res.json();
  showMessage(data.message, !res.ok);

  if (res.ok) checkLogin();
});

// signup form submission
signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const body = {
    name: document.getElementById("signup-name").value.trim(),
    username: document.getElementById("signup-username").value.trim(),
    email: document.getElementById("signup-email").value.trim(),
    password: document.getElementById("signup-password").value.trim(),
    confirmPassword: document.getElementById("signup-confirm").value.trim(),
  };

  // check if any field is empty before sending
  if (
    !body.name ||
    !body.username ||
    !body.email ||
    !body.password ||
    !body.confirmPassword
  ) {
    showMessage("Fill in all fields", true);
    return;
  }

  // client-side email format check
  const emailInput = document.getElementById("signup-email");
  const email = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showMessage("please enter a valid email", true);
    return;
  }

  const res = await fetch("/M01036513/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  showMessage(data.message, !res.ok);

  if (res.ok) showSection(loginSection);
});

// create post form submission
postForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const content = document.getElementById("post-content").value.trim();

  if (!content) {
    showMessage("post cannot be empty", true);
    return;
  }

  const res = await fetch("/M01036513/contents", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });

  const data = await res.json();
  showMessage(data.message, !res.ok);

  if (res.ok) {
    postForm.reset();
    loadFeed();
  }
});

// load feed posts from followed users
async function loadFeed() {
  const res = await fetch("/M01036513/feed");
  const posts = await res.json();

  feedContainer.innerHTML = posts.length
    ? posts
        .map(
          (p) =>
            `<div class="post"><strong>${p.username}</strong><p>${p.content}</p></div>`
        )
        .join("")
    : "<p>your feed is empty</p>";
}

// search posts by content
document
  .getElementById("post-search-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const q = document.getElementById("post-search-input").value;
    const res = await fetch(`/M01036513/contents?q=${q}`);
    const posts = await res.json();

    postSearchResults.innerHTML = posts.length
      ? posts
          .map(
            (p) =>
              `<div class="post"><b>${p.username}</b><p>${p.content}</p></div>`
          )
          .join("")
      : "<p>no posts found</p>";
  });

// search users and follow/unfollow
document
  .getElementById("user-search-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    const q = document.getElementById("user-search-input").value;
    const res = await fetch(`/M01036513/users?q=${q}`);
    const users = await res.json();

    userSearchResults.innerHTML = users.length
      ? users
          .map(
            (u) =>
              `<div class="post">${u.name} (@${u.username})<button onclick="followUser('${u._id}', this)">follow</button></div>`
          )
          .join("")
      : "<p>no users found</p>";
  });

// follow a user
async function followUser(userId, button) {
  const res = await fetch("/M01036513/follow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ followUserId: userId }),
  });

  const data = await res.json();
  showMessage(data.message, !res.ok);

  if (res.ok) button.disabled = true;
}

// unfollow a user
async function unfollowUser(userId, button) {
  const res = await fetch("/M01036513/follow", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ followUserId: userId }),
  });

  const data = await res.json();
  showMessage(data.message, !res.ok);

  if (res.ok) {
    button.textContent = "unfollowed";
    button.disabled = true;
    loadProfile();
  }
}

window.unfollowUser = unfollowUser;

// load profile stats, following and followers
async function loadProfile() {
  const stats = await fetch("/M01036513/profile/stats").then((r) => r.json());
  profileStats.innerHTML = `<div>posts: ${stats.posts}</div><div>following: ${stats.following}</div><div>followers: ${stats.followers}</div>`;

  const following = await fetch("/M01036513/profile/following").then((r) =>
    r.json()
  );
  profileFollowing.innerHTML = following.length
    ? following
        .map(
          (u) =>
            `<div class="post">${u.username}<button onclick="unfollowUser('${u._id}', this)">unfollow</button></div>`
        )
        .join("")
    : "<p>none</p>";

  const followers = await fetch("/M01036513/profile/followers").then((r) =>
    r.json()
  );
  profileFollowers.innerHTML = followers.length
    ? followers
        .map(
          (u) =>
            `<div class="post">${u.username}${
              !u.isFollowingBack
                ? `<button onclick="followBackUser('${u._id}', this)">follow back</button>`
                : ""
            }</div>`
        )
        .join("")
    : "<p>none</p>";
}

// follow back a user
async function followBackUser(userId, button) {
  const res = await fetch("/M01036513/follow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ followUserId: userId }),
  });

  const data = await res.json();
  showMessage("followed back");

  if (res.ok) {
    button.remove();
    loadProfile();
  }
}

window.followBackUser = followBackUser;

// "Log in to explore" link on home page
document.getElementById("home-login-link").addEventListener("click", (e) => {
  e.preventDefault();
  showSection(loginSection);
});

// switch to signup page from login
document.getElementById("show-signup").addEventListener("click", (e) => {
  e.preventDefault();
  showSection(signupSection);
});

// initialise app
checkLogin();
