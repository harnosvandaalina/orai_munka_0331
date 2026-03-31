import { KEPLISTA } from "./adat.JS";
import Kep from "./KEP.js";
import Kepek from "./Kepek.js";

const szuloElem = document.querySelector(".tarolo")
const kepElem = document.querySelectorAll(".kep")

new Kepek(KEPLISTA, szuloElem);

window.addEventListener("kivalaszt", (event)=>{
    let index = event.detail;
    console.log(index)
})