export function renderTasks(tasks) {
  return tasks.map((task) => {
    return `
        <div class="flex items-center justify-between my-3 text-xs">
           <div>
            <input type="checkbox" ${task?.isComplete ? 'checked' : ""} data-id=${task.id}>
            <span class="${task?.isComplete ? 'line-through' : ""}">${task?.titleTask}</span>
           </div>
           <div>
             <span>09:00</span>
              <span 
                class="${task?.Prority == "High" ? "text-[#b94d4d] bg-[#f5dada]" : 
                    task?.Prority == "Low" ? "text-[#64805d] bg-[#dce8d8]" :
                     "text-[#a97832] bg-[#f6e8ca]"} p-1 rounded">${task?.Prority}</span>
            </div>
        </div>
        `;
  }).join("");
}


// High
// Medium
// Low