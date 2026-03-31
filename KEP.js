

export default class Kep{

    #obj = {};
    constructor(obj = {src, cim, leiras, index}, szuloElem){
        this.#obj = obj;
        this.szuloElem = szuloElem;
        this.megjelenit();
        



        const kepElem = document.querySelector(".kep:last-child");
        kepElem.addEventListener("click", (event) =>{
            this.esemeny();
            console.log(event.target)
        });
    }

    megjelenit(){
        let kod = `
        <div class = "kep" id = ${this.#obj}>
        <img src= "${this.#obj.src}" alt = "${this.#obj.cim}">
        <p>${this.#obj.leiras}</p>
        </div>
        `
        console.log(this.szuloElem)
        this.szuloElem.insertAdjacentHTML("beforeend", kod);
    }

    esemeny(){
        const esemenyem = new CustomEvent("kivalaszt", {
            detail:this.#obj.index
        });
        window.dispatchEvent(esemenyem);
    }

    getObj(){ return this.#obj}
}

