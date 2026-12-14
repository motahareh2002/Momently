export function renderModal() {
  return `
        <div id="modalTask" class="fixed  inset-0 z-50 hidden items-center justify-center bg-black/50 p-4">
            <div class="mx-6 bg-white p-3 m-10 rounded-2xl md:w-1/4 ">
                <div class="text-sm flex items-center justify-between">
                <div class="flex flex-col">
                    <span class="text-2xl">Add New Task</span>
                    <p class="text-[0.5rem] text-gray-400 mt-2">
                        Create a new task and stay orgonized
                    </p>
                </div>
                <button id="closeModal" class="cursor-pointer"><i data-lucide="x" class="w-4 h-5"></i></button>
            </div>
            <div>
                <form action="" id="taskForm">
                    <div class="flex flex-col text-xs my-5">
                    <label for="" class="text-gray-500">Task Title</label>
                    <input 
                        type="text" 
                        placeholder="e.g.Study JS" 
                        id="titleTask"
                        class="p-2 border outline-none focus:border-sage border-gray-400 rounded-xl mt-2"
                    >
                </div>
                <div class="flex flex-col text-xs my-5">
                    <label for="" class="text-gray-500">Description</label>
                    <textarea 
                        type="text" 
                        placeholder="Add task details" 
                        id="detailsTask"
                        class="p-2 border outline-none border-gray-400 focus:border-sage rounded-xl mt-2"></textarea>
                </div>
                
                <div class="flex justify-between">
                    <div class="flex flex-col text-xs w-[50%]">
                        <label for="" class="text-gray-500">Prority</label> 
                        <select name="Prority" id="Prority" class="w-full mt-2 px-3 py-1.75 outline-none rounded-lg border  border-gray-400 bg-white focus:border-sage">
                            <option value="High">high</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>
                    <div class="flex flex-col text-xs ">
                        <label for="" class="text-gray-500">Category</label>
                        <input 
                            type="text" 
                            placeholder="e.g.Study JS"
                            id="categoryTask" 
                            class="p-2 border outline-none border-gray-400 focus:border-sage rounded-xl mt-2">
                    </div>
                </div>
                <button 
                    type="submit" 
                    id="createTask"
                    class="bg-sage cursor-pointer text-white  w-full my-3 p-2 rounded-xl"
                >
                    Create Task
                </button>
                </form>
            </div>
            </div>
        </div>
    `;
}
