let users = JSON.parse(localStorage.getItem("users")) || [];
let posts = JSON.parse(localStorage.getItem("posts")) || [];
let currentUser = localStorage.getItem("currentUser");

// Auto login
if (currentUser) showBlog();

function register() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (!username || !password) {
    alert("Enter username & password");
    return;
  }

  if (users.find(u => u.username === username)) {
    alert("User already exists");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registered successfully!");
}

function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  let user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    alert("Invalid credentials");
    return;
  }

  localStorage.setItem("currentUser", username);
  currentUser = username;

  showBlog();
}

function logout() {
  localStorage.removeItem("currentUser");
  location.reload();
}

function showBlog() {
  document.getElementById("auth-section").classList.add("hidden");
  document.getElementById("blog-section").classList.remove("hidden");
  document.getElementById("userDisplay").innerText = currentUser;

  renderPosts();
}

function createPost() {
  let title = document.getElementById("postTitle").value;
  let content = document.getElementById("postContent").value;

  if (!title || !content) {
    alert("Fill all fields");
    return;
  }

  posts.unshift({
    id: Date.now(),
    title,
    content,
    author: currentUser,
    comments: []
  });

  localStorage.setItem("posts", JSON.stringify(posts));

  document.getElementById("postTitle").value = "";
  document.getElementById("postContent").value = "";

  renderPosts();
}

function addComment(postId) {
  let input = document.getElementById("comment-" + postId);
  let text = input.value;

  if (!text) return;

  let post = posts.find(p => p.id === postId);
  post.comments.push({
    user: currentUser,
    text
  });

  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();
}

function renderPosts() {
  let container = document.getElementById("posts");
  container.innerHTML = "";

  posts.forEach(post => {
    let div = document.createElement("div");
    div.className = "post";

    div.innerHTML = `
      <h4>${post.title}</h4>
      <p>${post.content}</p>
      <small>By ${post.author}</small>

      <div>
        <input id="comment-${post.id}" placeholder="Add comment">
        <button onclick="addComment(${post.id})">Comment</button>
      </div>

      <div>
        ${post.comments.map(c => `
          <p class="comment"><b>${c.user}:</b> ${c.text}</p>
        `).join("")}
      </div>
    `;

    container.appendChild(div);
  });
}