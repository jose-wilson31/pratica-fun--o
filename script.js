const buttonStart = document.getElementById("start");
const buttonStop = document.getElementById("stop");
const titulo = document.querySelector("h1");
const tempo = document.getElementById("tempo");
const loginBtn = document.getElementById("loginBtn");
const loginInput = document.getElementById("login");
const senhaInput = document.getElementById("senha");

/*cores*/
const cores = ["red", "blue", "green",
    "yellow", "purple", "orange", "pink",
    "brown", "gray", "cyan", "magenta",
    "lime", "teal", "navy", "maroon",
    "olive", "silver", "gold", "coral",
    "indigo", "violet", "turquoise"];

let contador = 3;
let intervalo;

/*bloquear botoes*/
buttonStart.disabled = true;
buttonStop.disabled = true;


/*login*/
function fazerLogin() {
    const login = loginInput.value;
    const senha = senhaInput.value;

    if (login === "josew.silva@yahoo.com.br" && senha === "123") {
        alert("Login bem-sucedido!");

        /*limpar campos*/
        loginInput.value = "";
        senhaInput.value = "";

        /*habilitar botoes*/
        buttonStart.disabled = false;
        buttonStop.disabled = false;

    } else {
        alert("Login ou senha incorretos. Tente novamente.");
    }
}

/*start*/
function iniciar() {
    clearInterval(intervalo);
    intervalo = setInterval(() => {
        contador--;
        tempo.textContent = contador;
        if (contador === 0) {
            contador = 3;
            const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
            titulo.style.color = corAleatoria;
        }

    }, 1000);
}

/*stop*/
function parar() {
    clearInterval(intervalo);
    contador = 3;
    tempo.textContent = contador;
    titulo.style.color = "random";
}

/*eventos*/

buttonStart.addEventListener('click', iniciar);
buttonStop.addEventListener('click', parar);
loginBtn.addEventListener('click', fazerLogin);




