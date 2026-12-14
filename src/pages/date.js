import { Calendar } from "fullcalendar";
import themePlugin from "fullcalendar/themes/monarch";
import dayGridPlugin from "fullcalendar/daygrid";
import timeGridPlugin from "fullcalendar/timegrid";
import listPlugin from "fullcalendar/list";
import interactionPlugin from "fullcalendar/interaction";
import "fullcalendar/skeleton.css";
import "fullcalendar/themes/monarch/theme.css";
import "fullcalendar/themes/monarch/palettes/purple.css";
import { renderModalEvents } from "../components/modalEvents";
import { renderEventDetailsModal } from "../components/eventDetailsModal";
export function renderDate() {
  return `
  <section class="p-6">
      <h1 class="text-2xl font-bold text-forest mb-2">Calendar</h1>
      <p class="mb-6">Manage your dates and events</p>

      <div id="calendar"></div>
    </section>
    ${renderModalEvents()}
    ${renderEventDetailsModal()}
  `;
}

export function initDate() {
  let events = JSON.parse(localStorage.getItem("events")) || [];
  const calendarEl = document.getElementById("calendar");
  const closeModal = document.querySelector("#closeModalEvent");
  const modalEvent = document.querySelector("#modalEvent");
  const addNewEvent = document.querySelector("#addNewEvent");

  // details  event modal
  const title = document.querySelector("#title");
  const details = document.querySelector("#details");
  const date = document.querySelector("#date");
  const priority = document.querySelector(".priority");
  const category = document.querySelector("#category");
  const detailsEvent = document.querySelector("#detailevents"); 



  // closeModalDetailsEvent 
const closeModalDetailsEvent = document.querySelector("#closeModalDetailsEvent")
const detailevents = document.querySelector("#detailevents")
const closeDetailsEvent = ()=>{
  detailevents.classList.add("hidden")
  detailevents.classList.remove("flex") 
  
}
closeModalDetailsEvent.addEventListener("click",closeDetailsEvent)
document.querySelector("#closeDetailsEvent").addEventListener("click",closeDetailsEvent)
detailevents.addEventListener("click", (e) => {
    if (e.target === detailevents) {
      closeDetailsEvent()
    }
  });



  // priority
  function getEventColor(p) {
    if (p === "High") return "#b94d4d";
    if (p === "Medium") return "#d49a45";
    if (p === "Low") return "#87977d";
    return "#87977d";
  }

  if (!calendarEl) return;
  const calendar = new Calendar(calendarEl, {
    plugins: [
      themePlugin,
      dayGridPlugin,
      timeGridPlugin,
      listPlugin,
      interactionPlugin,
    ],

    initialView: "dayGridMonth",

    headerToolbar: {
      left: "prev,next today",
      center: "title",
      right: "dayGridMonth,timeGridWeek,timeGridDay,listWeek",
    },
    events: events.map((event) => ({
      id: event.id,
      title: event.titleEvent,
      start: event.dateEvent,
      color: getEventColor(event.ProrityEvent),
      details: event.detailsEvent,
      priority: event.ProrityEvent,
      category: event.catgoryEvent,
    })),
    selectable: true,
    dateClick: function (info) {
      const modalEvent = document.querySelector("#modalEvent");
      const dateEvent = document.querySelector("#dateEvent");
      modalEvent.classList.remove("hidden");
      modalEvent.classList.add("flex");
      dateEvent.value = info.dateStr;
    },
    eventClick: function (info) {
      const event = info.event;
      title.textContent = event.title;
      date.textContent = event.startStr;
      details.textContent = event.extendedProps.details;
      priority.textContent = event.extendedProps.priority;
      category.textContent = event.extendedProps.category;

      detailsEvent.classList.remove("hidden")
      detailsEvent.classList.add("flex")
      console.log(info.event.title);
      
    },
    height : 400 ,
    aspectRatio : 1.8
  });

  calendar.render();

  // Close modal
  closeModal.addEventListener("click", () => {
    modalEvent.classList.add("hidden");
    modalEvent.classList.remove("flex");
  });

  // Close modal by clicking outside
  modalEvent.addEventListener("click", (e) => {
    if (e.target === modalEvent) {
      modalEvent.classList.add("hidden");
      modalEvent.classList.remove("flex");
    }
  });
  function saveEvents() {
    localStorage.setItem("events", JSON.stringify(events));
  }

  addNewEvent.addEventListener("click", (e) => {
    e.preventDefault();
    const titleEvent = document.querySelector("#titleEvent");
    const detailsEvent = document.querySelector("#detailsEvent");
    const dateEvent = document.querySelector("#dateEvent");
    const ProrityEvent = document.querySelector("#ProrityEvent");
    const catgoryEvent = document.querySelector("#catgoryEvent");
    events = JSON.parse(localStorage.getItem("events")) || [];
    events.push({
      id: Date.now(),
      titleEvent: titleEvent.value,
      detailsEvent: detailsEvent.value,
      dateEvent: dateEvent.value,
      ProrityEvent: ProrityEvent.value,
      catgoryEvent: catgoryEvent.value,
    });
    saveEvents();

    calendar.addEvent({
      id: events[events.length - 1].id,
      title: titleEvent.value,
      start: dateEvent.value,
      color: getEventColor(ProrityEvent.value),
      details: detailsEvent.value,
      priority: ProrityEvent.value,
      category: catgoryEvent.value,
    });
    titleEvent.value = "";
    detailsEvent.value = "";
    dateEvent.value = "";
    ProrityEvent.value = "";
    catgoryEvent.value = "";
    modalEvent.classList.add("hidden");
    modalEvent.classList.remove("flex");
  });
}
