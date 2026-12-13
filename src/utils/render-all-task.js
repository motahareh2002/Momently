export function renderAllTask(tasks) {
  return tasks
    .map((task) => {
      return `
        <div  data-task=${task.id} class="flex items-center justify-between my-3 text-xs bg-white rounded-xl p-6">
           <div>
            <input class="p-2" type="checkbox" ${task?.isComplete ? "checked" : ""} data-id=${task.id}>
            <span class="${task?.isComplete ? "line-through" : ""} font-bold text-xl">${task?.titleTask}</span>
           </div>
           <div class="flex justify-between w-1/2">
             <span>${task?.categoryTask || ""}</span>
              <div class="flex">
              <span 
                class="${
                  task?.Prority == "High"
                    ? "text-[#b94d4d] bg-[#f5dada]"
                    : task?.Prority == "Low"
                      ? "text-[#64805d] bg-[#dce8d8]"
                      : "text-[#a97832] bg-[#f6e8ca]"
                } p-1 rounded mr-2">${task?.Prority}</span>
                     <button   class="closeTask cursor-pointer"><i data-lucide="x"></i></button>
              </div>
            </div>
        </div>
        `;
    })
    .join("");
}
