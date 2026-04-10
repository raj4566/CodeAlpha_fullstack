const API = 'http://localhost:5000';

// Get logged user
const currentUser = JSON.parse(localStorage.getItem("user"));

// Redirect if not logged in
if (!currentUser) {
  window.location.href = "login.html";
}

// Create Post
async function createPost() {
  const content = document.getElementById('postContent').value.trim();

  // 🚨 STRICT EMPTY CHECK
  if (!content || content.length < 1) {
    alert("Post cannot be empty");
    return;
  }

  await fetch(API + '/post', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: currentUser._id,
      content
    })
  });

  document.getElementById('postContent').value = "";
  loadPosts();
}

// Load Posts
async function loadPosts() {
  const res = await fetch(API + '/posts');
  const posts = await res.json();

  const feed = document.getElementById('feed');
  feed.innerHTML = '';

  posts.reverse().forEach(p => {
    const div = document.createElement('div');
    div.className = 'post';

    div.innerHTML = `
      <p>${p.content}</p>

      <div class="actions">
        <button onclick="likePost('${p._id}')">
          Like (${p.likes.length})
        </button>

        <button onclick="toggleComments('${p._id}')">
          Comments
        </button>
      </div>

      <div id="comments-${p._id}" class="comments" style="display:none;"></div>

      <input id="c-${p._id}" placeholder="Write a comment">
      <button onclick="addComment('${p._id}')">Add Comment</button>
    `;

    feed.appendChild(div);
  });
}

// Like
async function likePost(postId) {
  await fetch(API + '/like', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      postId,
      userId: currentUser._id
    })
  });

  loadPosts();
}

// Comments toggle
function toggleComments(postId) {
  const el = document.getElementById('comments-' + postId);

  if (el.style.display === "none") {
    el.style.display = "block";
    loadComments(postId);
  } else {
    el.style.display = "none";
  }
}

// Add comment
async function addComment(postId) {
  const text = document.getElementById('c-' + postId).value.trim();

  if (!text) return alert("Comment cannot be empty");

  await fetch(API + '/comment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      postId,
      userId: currentUser._id,
      text
    })
  });

  document.getElementById('c-' + postId).value = "";
  loadComments(postId);
}

// Load comments
async function loadComments(postId) {
  const res = await fetch(API + '/comments/' + postId);
  const comments = await res.json();

  const el = document.getElementById('comments-' + postId);
  el.innerHTML = comments.map(c => `<p>${c.text}</p>`).join('');
}

// Initial load
loadPosts();

function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}