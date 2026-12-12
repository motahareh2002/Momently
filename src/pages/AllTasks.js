

import { renderTasks } from "../utils/render-tasks";
export function renderAllTasks(tasks) {
  return `  
    <div>
            <section class="p-6 flex flex-col items-start md:flex-row  md:justify-between md:items-center"> 
                        <div>
                            <h1 class="text-2xl font-bold text-forest">    
                            My Tasks
                        </h1>
                        <h6 class="my-7">Orgenize your tasks and stay on track</h6> 
                        </div>
                        <button id="newTask" class="flex cursor-pointer items-center bg-sage-light px-10 p-2 text-xs rounded-2xl">
                            <i data-lucide="plus" class="mr-2"></i>
                            <span>Add New Task</span>
                        </button>
                </section>   

                <section>
                    <div class="flex flex-col p-6   justify-between mt-2" id="AlltaskList">
                        ${renderTasks(tasks)} 
                        </div>
                </section>
    </div>
    `;
}
