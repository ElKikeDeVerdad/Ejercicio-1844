import { PeticionDashboard } from "./Funcions/PeticionDashboard.js"

console.log("estoy en index.js")

if(location.pathname == '/dashboard'){
    PeticionDashboard()
}