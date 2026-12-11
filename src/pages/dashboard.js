import { renderHeader } from "../components/header";
import { renderSiderbar } from "../components/sidebar";
import { renderModal } from "../components/modal";
import gift from "../assets/image/gift.png";
export function renderDashboard() {
  return ` 
        <div class="min-h-screen flex bg-cream">
            ${renderSiderbar()}
            <main class="flex-1 ">
                ${renderHeader()}
                <section class="p-6 flex flex-col items-start md:flex-row  md:justify-between md:items-center"> 
                        <div>
                            <h1 class="text-2xl font-bold text-forest">    
                            Good Morning Moti
                        </h1>
                        <h6 class="my-7">Let's make today productive</h6> 
                        </div>
                        <button id="newTask" class="flex cursor-pointer items-center bg-sage-light p-2 text-xs rounded-2xl">
                            <i data-lucide="plus" class="mr-2"></i>
                            <span>Add New Task</span>
                        </button>
                </section>
                <section class="grid grid-cols-2 gap-3 md:flex justify-between p-6 text-xs md:text-xl">
                    <div class="flex flex-col items-center justify-between bg-white p-3 md:p-5 md:w-48 md:h-32 rounded-3xl shadow">
                        <i data-lucide="list-todo" class="w-5 h-6"></i>
                        <p>Total</p>
                        <span>13</span>
                    </div>
                    <div class="flex flex-col items-center justify-between bg-white p-3 md:p-5 md:w-48 md:h-32 rounded-3xl shadow">
                        <i data-lucide="check-circle-2" class="w-5 h-6"></i>
                        <p>Completed</p>
                        <span>2</span>
                    </div>
                    <div class="flex flex-col items-center justify-between bg-white p-3 md:p-5 md:w-48 md:h-32 rounded-3xl shadow">
                        <i data-lucide="clock-3" class="w-5 h-6"></i>
                        <p>Pending</p>
                        <span>3</span>
                    </div>
                    <div class="flex flex-col items-center justify-between bg-white p-3 md:p-5 md:w-48 md:h-32 rounded-3xl shadow">
                        <i data-lucide="clock-3" class="w-5 h-6"></i>
                        <p>In Progress</p>
                        <span>8</span>
                    </div>
                </section>
                <div class="grid md:grid-cols-2">
                    <section class="p-6 m-6 rounded-2xl bg-sage-light flex items-center justify-between">
                        <div class="grid grid-col-1">
                            <span class="text-forest">Next Big Moment</span>
                            <span class="text-forest font-bold text-3xl">
                                Your Birthday
                            </span>
                            <span class="text-[#77796f] font-bold text-2xl">12 Days Left</span>
                            <span class="text-[#77796f]">December 26,2026</span>
                        </div>
                        <img src="${gift}" alt="gift" class="w-20 h-20 md:w-42 md:h-42">
                    </section>
                    <section class="p-6 m-6 rounded-2xl bg-white ">
                        <div class="flex items-center justify-between">
                            <span class="font-bold">Today's Tasks</span>
                            <a href="#" class="text-[0.65rem] flex items-center text-gray-400">
                                <span>View All</span>
                                <i data-lucide="arrow-right" class="w-3 h-5"></i>
                            </a>
                        </div>
                        <div class="flex flex-col justify-between mt-2">
                            <div class="flex items-center justify-between my-3 text-xs">
                                <div>
                                    <input type="checkbox">
                                    <span>Study Js</span>
                                </div>
                                <div>
                                    <span>09:00</span>
                                    <span class="text-[#b94d4d] bg-[#f5dada] p-1 rounded">high</span>
                                </div>
                            </div>
                            <div class="flex items-center justify-between my-3 text-xs">
                                
                                <div>
                                    <input type="checkbox">
                                    <span>Work On portfolio</span>
                                </div>
                                <div>
                                    <span>08:00</span>
                                    <span class="text-[#a97832] bg-[#f6e8ca] p-1 rounded">Meduim</span>
                                </div>
                            </div>
                            <div class="flex items-center justify-between my-3 text-xs">
                                
                                <div>
                                    <input type="checkbox">
                                    <span>English Practice</span> 
                                </div>
                                <div>
                                    <span>15:00</span>
                                    <span class="text-[#64805d] bg-[#dce8d8] p-1 rounded">Low</span>
                                </div>
                            </div>
                            <div class="flex items-center justify-between my-3 text-xs"> 
                                <div>
                                    <input type="checkbox">
                                    <span>Gym Workout</span>
                                </div>
                                <div>
                                    <span>04:00</span>
                                    <span class="text-[#b94d4d] bg-[#f5dada] p-1 rounded">high</span>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
                ${renderModal()}
                </main>
        </div>
    `;
}
