import "./style.css";

import { createIcons, icons } from "lucide";
import { renderDate, initDate } from "./pages/date";
import { renderAllTasks, initAllTasks } from "./pages/AllTasks";
import { renderDashboardContent, initDashboard } from "./pages/dashboard";
import { renderEvents, initEvents } from "./pages/events";
import { renderDefaultPages } from "./components/defaultPages";
import { renderFocusTimer,initFocusTimer } from "./pages/focusTimer";
// Render default layout
document.querySelector("#app").innerHTML = renderDefaultPages();

const pageContent = document.querySelector("#page-content");

// Function to show dashboard
function showDashboard() {
  pageContent.innerHTML = renderDashboardContent();

  createIcons({ icons });

  initDashboard();
}

// Function to show all tasks
function showAllTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  pageContent.innerHTML = renderAllTasks(tasks.reverse());

  createIcons({ icons });
  initAllTasks();
}
function showDate() {
  pageContent.innerHTML = renderDate();

  createIcons({ icons });
  initDate();
}

function showEvents(){
  const events = JSON.parse(localStorage.getItem("events")) || [];
  pageContent.innerHTML = renderEvents(events);

  createIcons({ icons });
  initEvents();
}


function showFocusTimer(){ 
  pageContent.innerHTML = renderFocusTimer();

  createIcons({ icons });
  initFocusTimer();
}

// Initial page
// showDashboard();  
showFocusTimer()
// Handle navigation and sidebar
document.addEventListener("click", (e) => {
  // Sidebar toggle
  if (e.target.closest("#menu-toggle")) {
    document.querySelector("#sidebar").classList.toggle("-translate-x-full");
  }

  if (e.target.closest("#closeSide")) {
    document.querySelector("#sidebar").classList.toggle("-translate-x-full");
  }

  // Navigation links
  const link = e.target.closest('a[href^="#"]');

  if (!link) return;

  const href = link.getAttribute("href");

  if (href === "#AllTasks") {
    e.preventDefault();
    showAllTasks();
  }

  if (href === "#dashboard") {
    e.preventDefault();
    showDashboard();
  }

  if (href === "#date") {
    e.preventDefault();
    showDate();
  }
  if (href === "#events") {
    e.preventDefault();
    showEvents();
  }
  if (href === "#focusTimer") {
    e.preventDefault();
    showFocusTimer()
  }
});

