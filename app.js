function flip() {
  document.querySelector(".flip-card-inner").style.transform =
    "rotateY(180deg)";
}
function flipAgain() {
  document.querySelector(".flip-card-inner").style.transform = "rotateY(0deg)";
}

function signup() {
  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document
    .getElementById("confirmPassword")
    ?.value.trim();

  let users = JSON.parse(localStorage.getItem("data")) || [];

  if (!fullName || !email || !password) {
    return alert("Please fill all fields!");
  }

  if (confirmPassword && password !== confirmPassword) {
    return alert("Passwords do not match!");
  }

  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return alert("Email already exists!");
  }

  const userData = { fullName, email, password };
  users.push(userData);
  localStorage.setItem("data", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(userData));

  if (typeof Notyf !== "undefined") {
    new Notyf().success("Signup successful!");
  } else {
    alert("Signup successful!");
  }

  window.location.href = "index.html";
}

function login(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const users = JSON.parse(localStorage.getItem("data")) || [];

  const foundUser = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (foundUser) {
    localStorage.setItem("currentUser", JSON.stringify(foundUser));

    if (typeof Notyf !== "undefined") {
      new Notyf().success("Login successful!");
    } else {
      alert("Login successful!");
    }

    window.location.href = "main.html";
  } else {
    if (typeof Notyf !== "undefined") {
      new Notyf().error("Invalid email or password!");
    } else {
      alert("Invalid email or password");
    }
  }
}
const notyf = new Notyf({
  duration: 2000, 
  position: {
    x: 'right',
    y: 'bottom'
  },
  types: [
    {
      type: 'success',
      background: 'green',
      icon: {
        className: 'material-icons',
        tagName: 'i',
        text: 'check'
      }
    },
    {
      type: 'error',
      background: 'red',
      icon: {
        className: 'material-icons',
        tagName: 'i',
        text: 'warning'
      }
    }
  ]
});

function addBlog() {
  let BlogValue = document.getElementById("BlogValue").value;
  let blogDesc = document.getElementById("BlogDesc").value;

  if (!BlogValue || !blogDesc) {
    alert("Please fill all fields!")

    return;
  }

  let blogs = JSON.parse(localStorage.getItem("inpValue")) || [];
  blogs.push({ BlogValue, blogDesc, date: new Date().toLocaleString() });
  localStorage.setItem("inpValue", JSON.stringify(blogs));

  document.getElementById("BlogValue").value = "";
  document.getElementById("BlogDesc").value = "";

  displayBlogs();
}

function deleteBlog(index) {
  let blogs = JSON.parse(localStorage.getItem("inpValue")) || [];
  blogs.splice(index, 1);
  localStorage.setItem("inpValue", JSON.stringify(blogs));
  displayBlogs();
}

function editBlog(index) {
  let blogs = JSON.parse(localStorage.getItem("inpValue")) || [];
  let blog = blogs[index];

  document.getElementById("BlogValue").value = blog.BlogValue;
  document.getElementById("BlogDesc").value = blog.blogDesc;

  blogs.splice(index, 1);
  localStorage.setItem("inpValue", JSON.stringify(blogs));
  displayBlogs();
}

function displayBlogs() {
  let div = document.getElementById("div");
  let blogs = JSON.parse(localStorage.getItem("inpValue")) || [];

  div.innerHTML = "";
  blogs.forEach((blog, index) => {
    div.innerHTML += `
      <div class="blog">
        <h3>${blog.BlogValue}</h3>
        <p>${blog.blogDesc}</p>
        <p>${blog.date}</p>
        <div class="actions">
          <button class="edit-btn" onclick="editBlog(${index})">Edit</button>
          <button class="delete-btn" onclick="deleteBlog(${index})">Delete</button>
        </div>
      </div>
    `;
  });
}

window.onload = displayBlogs;

function logout() {
  localStorage.removeItem("currentUser");

  setTimeout(() => {
    window.location.href = "index.html";
  }, 1000);
}
