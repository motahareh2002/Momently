export function renderSiderbar() {
  return ` 
        <aside id="sidebar" class="fixed inset-y-0 left-0 z-50 w-64
  bg-forest text-cream p-5
  -translate-x-full transition-transform duration-300
  md:translate-x-0 md:static">

            
            <div class="flex items-center justify-between mb-8">
                <h1 class="text-3xl font-bold">
                  Momently
                </h1>
                <button class="md:hidden" id="closeSide">
                    <i  data-lucide="x"></i>
                </button>
            </div>    
             <a href="#dashboard" class="flex items-center gap-3 py-5">
                <i data-lucide="layout-dashboard"></i>
                <span>Dashboard</span>
            </a>
            <a href="#dashboard" class="flex items-center gap-3 py-5">
                <i data-lucide="list-checks"></i>
                <span>Tasks</span>
            </a>
            <a href="#dashboard" class="flex items-center gap-3 py-5">
                <i data-lucide="calendar-days"></i>
                <span>Date</span>
            </a>
            <a href="#dashboard" class="flex items-center gap-3 py-5">
                <i data-lucide="calendar-clock"></i>
                <span>Events</span>
            </a>
            <a href="#dashboard" class="flex items-center gap-3 py-5">
                <i data-lucide="timer"></i>
                <span>Focus Timer</span>
            </a>
            <a href="#dashboard" class="flex items-center gap-3 py-5">
                <i data-lucide="chart-no-axes-column-increasing"></i>
                <span>Progress</span>
            </a>
            <a href="#dashboard" class="flex items-center gap-3 py-5">
                <i data-lucide="settings"></i>
                <span>Setting</span>
            </a>
        </aside>
    `;
}

 