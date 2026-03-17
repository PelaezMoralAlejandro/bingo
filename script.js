const numeros = document.getElementById("numeros");
const carton = document.getElementById("carton");
let miBombo = []; // Array contenedor de las bolas
let miCarton = []; // Array contenedor de los números del jugador
let numSalidos = []; // Array con los números que salen
let correctas = 0; // Para validar cuando ha ganado
let pararJuego = false;

function startGame(){
    // Vaciamos los arrays para no duplicar los numeros
    miBombo.length = 0;
    miCarton.length = 0;
    numSalidos.length = 0;

    // Vaciamos el carton y el bombo
    numeros.innerHTML = "";
    carton.innerHTML = "";

    rellenarBombo(miBombo);
    miBombo.sort(() => Math.random() - 0.5); // Desordeno el array para que los números que se agreguen sean aleatorios
    rellenarCarton(miCarton);
}

function rellenarBombo(miBombo){
    for(let i = 1; i <= 90; i++){
        miBombo.push(i);
    }
}

function rellenarCarton(miCarton){
    for(let i = 0; i <= 26; i++){
        let numRandom = Math.floor(Math.random() * 90) + 1;

        if(!miCarton.includes(numRandom)){
            miCarton.push(numRandom);
            const casillaCarton = document.createElement("div");
            casillaCarton.textContent += numRandom;
            carton.appendChild(casillaCarton);
        } else {
            i--;
        }
    }
}

const intervalo = setInterval(sacarBola, 3000);

function sacarBola(){
    if(miBombo.length === 0){
        clearInterval(intervalo);
        return;
    }

    const numero = miBombo.pop(); // saca uno del bombo
    numSalidos.push(numero);

    const casilla = document.createElement("div");
    casilla.textContent += numero;
    numeros.appendChild(casilla);

    tacharNumero(numero);
}

function tacharNumero(numero){

    const casillas = document.querySelectorAll("#carton div");

    casillas.forEach(casilla => {
        casilla.addEventListener("click", e => {
            if(parseInt(casilla.textContent) === numero && !casilla.classList.contains("tachada")){
                casilla.classList.add("tachada");
                correctas++;

                if(correctas === 27){
                    alert("Bingooooooo!");
                    pararJuego = true;
                    clearInterval(intervalo);
                }
            }
        })
    });

}

startGame();