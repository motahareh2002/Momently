import { renderHeader } from "../components/header";
import { renderSiderbar } from "../components/sidebar";
import { renderModal } from "../components/modal"; 

export function renderDefaultPages(){
    return ` 
        <div class="min-h-screen flex bg-cream">
            ${renderSiderbar()}
            <main class="flex-1 ">
                ${renderHeader()}
                <div id="page-content"> 
                </div>
                ${renderModal()}
                </main>
        </div>
    `;
}