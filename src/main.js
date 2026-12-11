import "./style.css";
import { renderDashboard } from "./pages/dashboard";
import { createIcons, icons } from "lucide";

document.querySelector("#app").innerHTML = renderDashboard();
createIcons({
  icons,
});

const menuButton = document.querySelector("#menu-toggle");
const sidebar = document.querySelector("#sidebar");
const newTask = document.querySelector("#newTask");
const modalTask = document.querySelector('#modalTask')
const closeModal = document.querySelector("#closeModal")
menuButton.addEventListener("click", () => {
  sidebar.classList.toggle("-translate-x-full");
});
document.querySelector("#closeSide").addEventListener("click", () => {
  sidebar.classList.toggle("-translate-x-full");
});
newTask.addEventListener("click",()=>{
  modalTask.classList.toggle("hidden")
  modalTask.classList.add("flex")
})
closeModal.addEventListener("click",()=>{
  modalTask.classList.toggle("hidden")
  modalTask.classList.add("flex")
})