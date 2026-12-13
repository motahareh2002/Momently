

import profile from '../assets/image/profile.jpg'
export function renderHeader(){
    return`
        <header class="flex items-center justify-between bg-white p-6">
            <i data-lucide="menu" class="md:hidden" id="menu-toggle"></i> 
            <i data-lucide="bell"></i> 
            <input 
                placeholder="search..." 
                type="text" 
                class=" mt-8 md:mt-0 outline-none border w-1/2 hidden md:block border-gray-500 p-2.5 bg-white rounded-xl"
            >
            <img src="${profile}" alt="profile" class="w-8 h-8 md:w-12 md:h-12 rounded-full border">
        </header>
    `
}