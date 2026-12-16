import { renderModalEvents } from "../components/modalEvents";
import { renderShowEvents } from "../components/showEvents";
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
                <div class="grid md:grid-cols-3 gap-10 m-6"  id="allEventList">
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
    document.querySelector("#allEventList").innerHTML = renderShowEvents(JSON.parse(localStorage.getItem("events")))
    titleEvent.value = "";
    detailsEvent.value = "";
    dateEvent.value = "";
    ProrityEvent.value = "";
    catgoryEvent.value = "";
    modalEvent.classList.add("hidden");
    modalEvent.classList.remove("flex");
  });
}
