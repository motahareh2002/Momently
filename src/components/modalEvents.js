export function renderModalEvents() {
  return `
            <div id="modalEvent" class="fixed hidden inset-0 z-50 items-center justify-center bg-black/50 p-4">
            <div class="mx-6 bg-white p-3 m-10 rounded-2xl md:w-1/4 ">
                <div class="text-sm flex items-center justify-between">
                <div class="flex flex-col">
                    <span class="text-2xl">Create Event</span>
                    <p class="text-[0.5rem] text-gray-400 mt-2">
                        add a new event to your calendar
                    </p>
                </div>
                <button id="closeModalEvent" class="cursor-pointer"><i data-lucide="x" class="w-4 h-5"></i></button>
            </div>
            <div>
                <form action="" >
                    <div class="flex flex-col text-xs my-5">
                    <label for="" class="text-gray-500">Event Title</label>
                    <input 
                        type="text" 
                        placeholder="Enter Event Title..." 
                        id="titleEvent"
                        class="p-2 border outline-none focus:border-sage border-gray-400 rounded-xl mt-2"
                    >
                </div>
                <div class="flex flex-col text-xs my-5">
                    <label for="" class="text-gray-500">Description</label>
                    <textarea 
                        type="text" 
                        placeholder="write a description..." 
                        id="detailsEvent"
                        class="p-2 border outline-none border-gray-400 focus:border-sage rounded-xl mt-2"></textarea>
                </div>
                <div class="flex flex-col text-xs my-5">
                    <label for="" class="text-gray-500">Event Date</label>
                    <input 
                        type="date" 
                        placeholder="Enter a date" 
                        id="dateEvent"
                        class="p-2 border outline-none border-gray-400 focus:border-sage rounded-xl mt-2"/>
                </div>
                <div class="flex justify-between">
                    <div class="flex flex-col text-xs w-[50%]">
                        <label for="" class="text-gray-500">Prority</label> 
                        <select name="Prority" id="ProrityEvent" class="w-full mt-2 px-3 py-1.75 outline-none rounded-lg border  border-gray-400 bg-white focus:border-sage">
                            <option value="High">high</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>
                    <div class="flex flex-col text-xs ">
                        <label for="" class="text-gray-500">Category</label> 
                        <select name="category" id="catgoryEvent" class="w-full mt-2 px-3 py-1.75 outline-none rounded-lg border  border-gray-400 bg-white focus:border-sage">
                            <option value="High">Work</option>
                            <option value="Personal">Personal</option>
                            <option value="Study">Study</option>
                            <option value="Health">Health</option>
                            <option value="Shopping">Shopping</option>
                            <option value="Meeting">Meeting</option>
                            <option value="Family">Family</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>
                <button 
                    type="submit" 
                    id="addNewEvent"
                    class="bg-sage cursor-pointer text-white  w-full my-3 p-2 rounded-xl"
                >
                    Add New Event
                </button>
                </form>
            </div>
            </div>
        </div>
    `;
}
