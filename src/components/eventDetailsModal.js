


export function renderEventDetailsModal (){
    return`
        <div id="detailevents" class="fixed hidden inset-0 z-50 items-center justify-center bg-black/50 p-4">
            <div class="mx-6 bg-white p-3 m-10 rounded-2xl md:w-1/4 ">
                <div class="text-sm flex items-center justify-between">
                <div class="flex flex-col">
                    <span class="text-2xl">Details Event</span>  
                </div>
                <button id="closeModalDetailsEvent" class="cursor-pointer"><i data-lucide="x" class="w-4 h-5"></i></button> 
            </div> 
            <div>
                <p id="title"></p>
                <p id="details"></p>
                <p id="date"></p>
                <p id="category"></p>
                <p id="priority"></p> 
            </div>
        </div>
    `
}