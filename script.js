const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const category = tab.textContent.trim().toLowerCase();

    cards.forEach(card => {
      const type = card.dataset.category;
      if (category.includes('all') || category.includes(type)) {
        card.style.display = 'block';
        setTimeout(() => (card.style.opacity = 1), 100);
      } else {
        card.style.opacity = 0;
        setTimeout(() => (card.style.display = 'none'), 300);
      }
    });
  });
});

document.getElementById("shopBtn").addEventListener("click", () => {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

// Search
const searchInput = document.querySelector(".search-box input");
const products = document.querySelectorAll(".card");

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase();

  products.forEach((card) => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const description = card.querySelector("p").textContent.toLowerCase();

    if (title.includes(searchValue) || description.includes(searchValue)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// favourite and cart
const favButtons = document.querySelectorAll(".fav-btn");
const cartButtons = document.querySelectorAll(".cart-btn");
const favCounter = document.querySelector(".fav-count");
const cartCounter = document.querySelector(".cart-count");
const favIcon = document.querySelector(".favourite img");
const cartIcon = document.querySelector(".cart img");
const product = document.querySelectorAll(".card");

let favorites = [];
let cart = [];

function updateCounts() {
  favCounter.textContent = favorites.length;
  cartCounter.textContent = cart.length;
}

favButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card");
    const name = card.querySelector("h3").textContent;

    if (favorites.includes(name)) {
      favorites = favorites.filter((item) => item !== name);
      btn.classList.remove("active");
      btn.style.color = "";
    } else {
      favorites.push(name);
      btn.classList.add("active");
      btn.style.color = "#ff5e78";
    }

    updateCounts();
  });
});

cartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card");
    const name = card.querySelector("h3").textContent;

    if (cart.includes(name)) {
      cart = cart.filter((item) => item !== name);
      btn.classList.remove("active");
      btn.style.color = "";
    } else {
      cart.push(name);
      btn.classList.add("active");
      btn.style.color = "#ff5e78";
    }

    updateCounts();
  });
});

favIcon.addEventListener("click", () => {
  products.forEach((card) => {
    const name = card.querySelector("h3").textContent;
    card.style.display = favorites.includes(name) ? "block" : "none";
  });
});

cartIcon.addEventListener("click", () => {
  products.forEach((card) => {
    const name = card.querySelector("h3").textContent;
    card.style.display = cart.includes(name) ? "block" : "none";
  });
});

document.addEventListener("dblclick", () => {
  productCards.forEach((card) => (card.style.display = "block"));
});



// Review
document.getElementById('submitReview').addEventListener('click', () => {
  const userReview = document.getElementById('userReview').value.trim();
  if (userReview !== "") {
    alert("Thank you for your review! ");
    document.getElementById('userReview').value = "";
  } else {
    alert("Please write something before submitting ");
  }
});

// Login-signin form
const profileIcon = document.querySelector('.profile img');
const modal = document.getElementById('Modal');
const closeBtn = document.querySelector('.close-btn');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const toSignup = document.getElementById('toSignup');
const toLogin = document.getElementById('toLogin');

profileIcon.addEventListener('click', () => {
  modal.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

toSignup.addEventListener('click', () => {
  loginForm.classList.add('hidden');
  signupForm.classList.remove('hidden');
});

toLogin.addEventListener('click', () => {
  signupForm.classList.add('hidden');
  loginForm.classList.remove('hidden');
});

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

document.getElementById('signupBtn').addEventListener('click', () => {
  alert('🎉 Account created successfully! Welcome to Sweet Creations');
  modal.style.display = 'none';
});

document.getElementById('loginBtn').addEventListener('click', () => {
  alert('Welcome back!');
  modal.style.display = 'none';
});
