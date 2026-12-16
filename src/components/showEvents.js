


export function renderShowEvents (events){
    return events.map((event)=>{
        const date = new Date(`${event?.dateEvent}` )
        const month = date.toLocaleString("en-US",{
            month : "short"
        })
        const day = date.getDate()
        const weekday = date.toLocaleString("en-US",{
            weekday : "short"
        })
       return `
        <div class="flex  border-sage border-l-4 rounded-2xl p-5 shadow-2xl w-full">
            <div class="mr-5 bg-sage-light p-3 px-4 flex flex-col items-center justify-between text-forest font-medium rounded-xl">
                <p>${month}</p>
                <p class="font-black">${day}</p>
                <p>${weekday}</p> 
            </div>
            <div class="flex flex-col items-start">
                <div class="flex justify-between w-full">
                    <span class="font-bold text-2xl">${event?.titleEvent}</span>
                    <span class="${
                  event?.ProrityEvent == "High"
                    ? "text-[#b94d4d] bg-[#f5dada]"
                    : event?.ProrityEvent == "Low"
                      ? "text-[#64805d] bg-[#dce8d8]"
                      : "text-[#a97832] bg-[#f6e8ca]"
                } px-2 rounded-full py-1">${event?.ProrityEvent}</span>
                </div>
                <p  class="border px-3 py-1 rounded-xl text-sage border-sage bg-sage-light my-2 ">${event?.catgoryEvent}</p>
                <p class="text-gray-500">${event?.detailsEvent}</p>
            </div>
        </div>
    `
    }).join("")
}
 