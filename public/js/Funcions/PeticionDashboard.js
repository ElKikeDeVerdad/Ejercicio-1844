import { datosPintar } from "./helpers.js"

export const PeticionDashboard = async ()=>{
                let token = localStorage.getItem("token")

                console.log("entro ... token? ",token)

                const paginaEnTexto = await fetch("/pagina-dashboard",{
                    method:"GET",
                    headers: {
                Authorization: `Bearer ${token}`
}
                })
                const paginaText = await paginaEnTexto.text()
                console.log("pagina ?",paginaText)
                let etiquetaMain = document.querySelector("main")
                etiquetaMain.innerHTML = paginaText;

                pinto.addEventListener("click",(e)=>{
                    e.preventDefault();
                    console.log("pintando ?")
                    datosPintar()
                })
                
}