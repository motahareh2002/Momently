export function renderEventDetailsModal() {
  return `
        <div id="detailevents" class="fixed  hidden inset-0 z-50 items-center justify-center bg-black/50 p-4">
            <div class="mx-6 bg-white p-3 m-10 rounded-2xl md:w-1/2 lg:w-1/3 ">
                <div class="text-sm flex items-center justify-between border-b pb-3">
                    <div class="flex flex-col">
                        <span class="text-2xl font-bold">Event Details</span>  
                    </div>
                    <button id="closeModalDetailsEvent" class="cursor-pointer"><i data-lucide="x" class="w-4 h-5"></i></button> 
                </div>  
                <div class="border-l-5 p-3 border-sage my-5 flex justify-between items-center">
                    <div>
                        <p id="title" class="font-bold text-xl"></p> 
                    </div>
                    <div class="bg-sage  p-2 rounded-lg "></div>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-5 text-sm">
                    <div class="bg-gray-100 rounded-lg flex items-start p-3 ">
                        <i data-lucide="calendar" class="mr-4 text-sage"></i>\
                        <div>
                            <span>Date</span>
                            <p id="date" class=" mt-5"></p>
                        </div>
                    </div>
                    <div class="bg-gray-100 rounded-lg flex items-start p-3 ">
                        <i data-lucide="folder" class="mr-4 text-sage"></i>\
                        <div>
                            <span>Category</span> 
                            <p id="category" class=" mt-5 text-white px-2 py-1 rounded bg-sage"></p>
                        </div>
                    </div>
                    <div class="bg-gray-100 rounded-lg flex items-start p-3">
                        <i data-lucide="star" class="mr-4 text-sage"></i>\
                        <div>
                            <span>Priority</span>
                            <p class="priority text-red-900 bg-red-100 rounded px-2 py-1 mt-5"  ></p>  
                        </div>
                    </div>
                </div>
                <div class="">
                    <div class="font-bold text-xl my-3 flex items-center">
                        <i data-lucide="file-text"></i>
                        <span >Details</span>
                    </div>
                    <p  id="details" class="bg-sage-light p-3 rounded text-forest details"> </p>
                
                    <div class="flex justify-end cursor-pointer" id="closeDetailsEvent">
                        <button class="bg-sage text-white mt-3 px-3 py-2 flex justify-between items-center rounded">
                            <i data-lucide="calendar" class="mr-2"></i>
                            Close
                        </button>
                    </div>
                </div> 
            </div>
        </div>
    `;
}
