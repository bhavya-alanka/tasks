// SIDEBAR TOGGLE

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// DARK MODE TOGGLE

const themeToggle = document.querySelector(".theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Change Icon
  const icon = themeToggle.querySelector("i");

  if (document.body.classList.contains("dark-mode")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});

// ACTIVE MENU HIGHLIGHT

const menuItems = document.querySelectorAll(".menu-title");

menuItems.forEach((item) => {
  item.addEventListener("click", () => {

    menuItems.forEach((menu) => {
      menu.classList.remove("active");
    });

    item.classList.add("active");
  });
});

// CLOSE SIDEBAR ON MOBILE AFTER CLICK

menuItems.forEach((item) => {
  item.addEventListener("click", () => {

    if (window.innerWidth <= 900) {
      sidebar.classList.remove("active");
    }

  });
});

// SIMPLE BUTTON ACTION

const newTaskBtn = document.querySelector(".primary-btn");

newTaskBtn.addEventListener("click", () => {
  alert("New Task Feature Coming Soon 🚀");
});

// TABLE ROW HOVER EFFECT

const tableRows = document.querySelectorAll("tbody tr");

tableRows.forEach((row) => {

  row.addEventListener("mouseenter", () => {
    row.style.background = "#f3f0ff";
    row.style.transition = "0.3s";
  });

  row.addEventListener("mouseleave", () => {
    row.style.background = "transparent";
  });

});

// WELCOME MESSAGE

window.addEventListener("load", () => {

  console.log("ApexPlanet Dashboard Loaded Successfully ✅");

});

// LIVE TIME GREETING

const welcomeText = document.querySelector(".welcome-box h2");

const hour = new Date().getHours();

if (hour < 12) {
  welcomeText.innerHTML = "Good Morning, Bhavya ☀️";
}
else if (hour < 18) {
  welcomeText.innerHTML = "Good Afternoon, Bhavya 🌤️";
}
else {
  welcomeText.innerHTML = "Good Evening, Bhavya 🌙";
}