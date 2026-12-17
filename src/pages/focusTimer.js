export function renderFocusTimer() {
  return `
        <section class="p-6">
            <section class=" flex flex-col items-start md:flex-row  md:justify-between md:items-center">  
                    <h1 class="text-3xl font-bold text-forest">    
                    Focus Timer
                    </h1>
                    <h6 class="my-7">Stay focused.Get more done</h6>  
            </section>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5"> 
                
                <div class="bg-white rounded-3xl shadow-sm border border-sage/30 p-8 flex flex-col items-center">

                    <h2 class="text-xl font-semibold text-forest mb-8">
                    Focus Time
                    </h2>

                    <div class="w-64 h-64 rounded-full border-12 border-sage flex flex-col items-center justify-center">
                        <span class="text-6xl font-bold text-forest">
                            25:00
                        </span>
                        <p class="text-gray-500 mt-3">
                            Time to focus!
                        </p>
                    </div>

                    <div class="flex items-center gap-4 mt-8">
                        <button class="bg-forest text-white px-5 py-3 rounded-full cursor-pointer">
                            Start
                        </button>

                        <button class="border border-sage px-3 py-3 rounded-full cursor-pointer">
                            Reset
                        </button>
                        <button class="border border-sage p-3 rounded-full cursor-pointer">
                            <i data-lucide="rotate-ccw"></i>
                        </button>
                    </div>

                </div>
                <div>
                    <div class="shadow-sm border border-sage/30 rounded-3xl pt-5 px-5 bg-white">
                        <div class="flex items-center ">
                            <i data-lucide="settings" class="text-forest mr-2 font-bold"></i>
                            <span>Pomodoro Settings</span>
                        </div>
                        <div class="flex flex-col gap-5 lg:flex-row justify-between items-center my-5">
                            <button class="flex flex-col items-center justify-between  cursor-pointer py-10 rounded-3xl bg-sage-light w-42 h-42">
                                <i class="text-sage" data-lucide="target"></i>
                                <span class="font-bold mt-2 text-2xl">25 min</span>
                                <span class="text-xs">Focus</span>
                            </button>
                            <button class="flex flex-col items-center justify-between  cursor-pointer py-10 rounded-3xl bg-sage-light/35 w-42 h-42">
                                <i class="text-sage" data-lucide="coffee"></i>
                                <span class="font-bold mt-2 text-2xl">5 min</span>
                                <span class="text-xs">Short Break</span>
                            </button>
                            <button class="flex flex-col items-center justify-between  cursor-pointer py-10 rounded-3xl bg-sage-light/35 w-42 h-42">
                                <i class="text-sage" data-lucide="armchair"></i>
                                <span class="font-bold mt-2 text-2xl">15 min</span>
                                <span class="text-xs">Long Break</span>
                            </button>
                        </div>
                    </div> 
                    <div class="shadow-sm border border-sage/30 rounded-3xl p-5 bg-white my-5">
                        <div class="flex items-center">
                            <i data-lucide="clipboard-check"></i>
                            <span>What are you working on ? </span>
                        </div>
                        <div class="relative mt-4">
                            <i data-lucide="laptop" class="absolute text-forest top-3.5 left-3.5"></i>
                            <select name="" id="focusTask"  class="w-full appearance-none border border-sage rounded-full py-3 pl-12 pr-10 bg-transparent text-gray-500 outline-none">
                                <option value="">Choose a task</option>
                            </select>
                            <i data-lucide="chevron-down" class="absolute text-forest top-3.5 right-3.5"></i>
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row gap-5 items-center justify-between">
                        <div class="shadow-sm text-forest border border-sage/30 rounded-3xl p-5 w-48 h-22 bg-white flex items-center">
                            <i data-lucide="check-circle"></i>
                            <div class="ml-2">
                                <p class="font-bold text-xl">12</p>
                                <span class="text-xs">Completed Sessions</span>
                            </div>
                        </div>
                        <div class="shadow-sm text-forest border border-sage/30 rounded-3xl p-5 w-48 h-22 bg-white flex items-center">
                            <i data-lucide="clock"></i>
                            <div class="ml-2">
                                <p class="font-bold text-xl">3h 20m</p>
                                <span class="text-xs">Total Focus Time</span>
                            </div>
                        </div>
                        <div class="shadow-sm text-forest border border-sage/30 rounded-3xl p-5 w-48 h-22 bg-white flex items-center">
                            <i data-lucide="flame"></i>
                            <div class="ml-2">
                                <p class="font-bold text-xl">5</p>
                                <span class="text-xs">Current Streak</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

export function initFocusTimer() {}
