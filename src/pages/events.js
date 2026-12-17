import { renderModalEvents } from "../components/modalEvents";
import { renderShowEvents } from "../components/showEvents";
import { createIcons, icons } from "lucide";
export function renderEvents(events) {
  return `
            <div>
                <section class="p-6 flex flex-col items-start md:flex-row  md:justify-between md:items-center"> 
                        <div>
                            <h1 class="text-3xl font-bold text-forest">    
                            Events
                        </h1>
                        <h6 class="my-7">Keep track of your special moments</h6> 
                        </div>
                        <button id="newEvent" class="flex cursor-pointer items-center bg-sage text-white px-10 p-2 text-xs rounded-2xl">
                            <i data-lucide="plus" class="mr-2"></i>
                            <span>Add Event</span>
                        </button>
                </section> 
                <div class="grid lg:grid-cols-2 gap-10 m-6"  id="allEventList">
                    ${renderShowEvents(events)}
                </div>
            </div>
             
                ${renderModalEvents()}
                
    `;
}

export function initEvents() {
  let events = JSON.parse(localStorage.getItem("events")) || [];
  const closeModal = document.querySelector("#closeModalEvent");
  const addNewEvent = document.querySelector("#newEvent");
  const addNEvent = document.querySelector("#addNewEvent");
  const modalEvent = document.querySelector("#modalEvent");
  const allEventList = document.querySelector("#allEventList");
  const titleEvent = document.querySelector("#titleEvent");
  const detailsEvent = document.querySelector("#detailsEvent");
  const dateEvent = document.querySelector("#dateEvent");
  const ProrityEvent = document.querySelector("#ProrityEvent");
  const catgoryEvent = document.querySelector("#catgoryEvent");
  let editEventId = null;
  addNewEvent.addEventListener("click", () => {
    modalEvent.classList.remove("hidden");
    modalEvent.classList.add("flex");
  });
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

  //   add new event

  function saveEvents() {
    localStorage.setItem("events", JSON.stringify(events));
  }
  addNEvent.addEventListener("click", (e) => {
    e.preventDefault();

    events = JSON.parse(localStorage.getItem("events")) || [];
    if (editEventId) {
      events = events.map((event) => {
        if (event?.id == editEventId) {
          return {
            ...event,
            titleEvent: titleEvent.value,
            detailsEvent: detailsEvent.value,
            dateEvent: dateEvent.value,
            ProrityEvent: ProrityEvent.value,
            catgoryEvent: catgoryEvent.value,
          };
        }
        return event;
      });
    } else {
      events.push({
        id: Date.now(),
        titleEvent: titleEvent.value,
        detailsEvent: detailsEvent.value,
        dateEvent: dateEvent.value,
        ProrityEvent: ProrityEvent.value,
        catgoryEvent: catgoryEvent.value,
      });
    }
    saveEvents();
    document.querySelector("#allEventList").innerHTML = renderShowEvents(
      JSON.parse(localStorage.getItem("events")),
    );
    titleEvent.value = "";
    detailsEvent.value = "";
    dateEvent.value = "";
    ProrityEvent.value = "";
    catgoryEvent.value = "";
    modalEvent.classList.add("hidden");
    modalEvent.classList.remove("flex");
    editEventId = null;
    createIcons({ icons });
  });

  // Edit Event
  allEventList.addEventListener("click", (e) => {
    e.preventDefault();
    let events = JSON.parse(localStorage.getItem("events")) || [];

    const editEventBtn = e.target.closest(".editEventBtn");
    if (!editEventBtn) return;
    const eventElement = editEventBtn.closest("[data-event]");
    const eventId = eventElement.dataset.event;
    editEventId = eventId;
    const editEvent = events.find((e) => {
      return e?.id == eventId;
    });
    modalEvent.classList.add("flex");
    modalEvent.classList.remove("hidden");
    titleEvent.value = editEvent?.titleEvent;
    detailsEvent.value = editEvent?.detailsEvent;
    dateEvent.value = editEvent?.dateEvent;
    ProrityEvent.value = editEvent?.ProrityEvent;
    catgoryEvent.value = editEvent?.catgoryEvent;
    createIcons({ icons });
  });

  // delete Event
  allEventList.addEventListener("click", (e) => {
    e.preventDefault();
    let events = JSON.parse(localStorage.getItem("events")) || [];

    const deleteEventBtn = e.target.closest(".deleteEventBtn");
    if (!deleteEventBtn) return;
    const eventElement = deleteEventBtn.closest("[data-event]");
    const eventId = eventElement.dataset.event;
    const taskRemove = events.findIndex((t) => {
      t?.id === eventId;
    });
    events.splice(taskRemove, 1);
    localStorage.getItem("events");
    localStorage.setItem("events", JSON.stringify(events));

    allEventList.innerHTML = renderEvents(events.slice().reverse());

    createIcons({ icons });
    location.reload();
    console.log();
    
  });
}
