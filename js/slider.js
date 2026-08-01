const imagen = [
    "img/foto1.jpg",
    "img/foto2.jpg",
    "img/foto3.jpg"
];

let indice=0

const slider= document.getElementById("imagenSlider")

function cambiarimagen(){
    indice++;

    if(indice >=imagen.length){
        indice=0;
    }

    slider.src = imagen[indice];
}

setInterval(cambiarimagen, 3000);