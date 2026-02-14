var audio = document.getElementById("audio");
var lyrics = document.querySelector("#lyrics");

window.addEventListener("load", function() {
    audio.play().catch(function(error) {
        console.log("El navegador bloqueó el autoplay. Esperando clic del usuario.");
    });
});

document.addEventListener("click", function() {
    audio.play();
}, { once: true });

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "EL VERANO SE HA EXTENDIDO EN EL AIRE", time: 1 },
  { text: "YA SE PUEDE SENTIR LA BRISA SOPLAR", time: 6 },
  { text: "LA ULTIMA OLA DE FRIO SE ESTA YENDO", time: 9 },
  { text: "LOS DIAS SE ESTABAN VOLVIENDO CADA VEZ MAS LARGOS", time: 13 },
  { text: "PERO MIS DIAS SEGUIAN, Y SEGUIAN, Y SEGUIAN", time: 17 },
  { text: "LOS RAYOS DE LA LUZ DEL SOL ME EMPAPARON", time: 21 },
  { text: "Y MIRE HACIA EL CIELO NOCTURNO", time: 24 },
  { text: "ERA UNA NOCHE QUE SE SENTIA BASTANTE SOLITARIA", time: 26 },
  { text: "PERO, EN UN ABRIR Y CERRAR DE OJOS, LA OBSCURIDAD SE DESVANECIO", time: 29 },
  { text: "FLORECIERON BAJO LA LUZ DEL SOL", time: 32 },
  { text: "RECUERDOS DE NOSOTROS JUNTOS", time: 36 },
  { text: "TODAS ESTAS LUCES ESTAN COLOREADAS POR TI", time: 41 },
  { text: "TODOS ESTOS MOMENTOS SON PRECIOSOS GRACIAS A TI", time: 44 },
  { text: "HAN PASADO CUATRO ESTACIONES CONTIGO A MI LADO", time: 47 },
  { text: "QUEDANDO CUATRO AROMAS EN EL AIRE DEBIDO A TI", time: 50 },
  { text: "ERES TODAS LAS RAZONES POR LAS QUE PUEDO REIR", time: 54 },
  { text: "ERES TODAS LAS RAZONES POR LAS QUE CANTO ESTA CANCION", time: 57 },
  { text: "ESTOY AGRADECIDO POR PODER ESTAR A TU LADO AHORA", time: 61 },
  { text: "TRATARE DE VOLVERME AUN MAS BRILLANTE", time: 64 },
  { text: "ME PREGUNTO SI TODO DESAPARECERA", time: 69 },
  { text: "PUEDE QUE TODO ESTO SOLO SEA UN SUEÑO", time: 71 },
  { text: "DOY VUELTAS Y VUELTAS EN CAMA HASTA VOLVER A CAER DORMIDO", time: 74 },
  { text: "¿PODRIA ESTO DURAR POR TODA LA ETERNIDAD?", time: 78 },
  { text: "UN SENTIMIENTO DE TEMOR APARECE DESDE LO PROFUNDO DE MI CORAZON", time: 82 },
  { text: "INTENTO CALMARLO", time: 86 },
  { text: "PERO TERMINO ENCERRADO EN LA OBSCURA NOCHE", time: 90 },
  { text: "EN UNA NOCHE SOLITARIA", time: 93 },
  { text: "SIN DARME CUENTA, EL CIELO LLENO DE NUBES GRISES SE DESPEJO", time: 96 },
  { text: "BAJO UN RAYO DE LUZ, SIEMPRE AHI PARA MI", time: 100 },
  { text: "ESTA EL CALOR QUE DEJASTE CONMIGO", time: 103 },
  { text: "ERES EL CALOR QUE TIÑE TODAS LAS LUCES", time: 108 },
  { text: "EL TIEMPO VUELA PERFECTO PARA MI UNA VEZ MAS", time: 111 },
  { text: "VUELVEN A PASAR LAS CUATRO ESTACIONES", time: 114 },
  { text: "DEJANDO PROFUNDAMENTE UNA PARE DE ELLAS", time: 117 },
  { text: "ERES LA RAZON POR LA QUE SONRIO", time: 121 },
  { text: "Y LA RAZON POR LA QUE PUEDO CANTAR ESTA CANCION", time: 124 },
  { text: "ESTOY MUY AGRADECIDO POR PODER ESTAR A TU LADO", time: 127 },
  { text: "DARE LO MEJOR DE MI PARA VOLVERME MAS BRILLANTE", time: 131 },
  { text: "UNA NOCHE LLENA DE ESTRELLAS", time: 135 },
  { text: "ESPERO QUE DUERMAS BIEN, MI TU", time: 139 },
  { text: "MI LUZ PURPURA BRILLANTE", time: 142 },
  { text: "ESTOY AGRADECIDO POR PODER ESTAR A TU LADO AHORA", time: 144 },
  { text: "EN UNA NOCHE LLENA DE ESTRELLAS", time: 148 },
  { text: "ESPERO QUE DUERMAS BIEN, MI TU", time: 151 },
  { text: "MI LUZ PURPURA BRILLANTE", time: 155 },
  { text: "ESTOY AGRADECIDO POR PODER ESTAR A TU LADO", time: 157 },
  { text: "🧡✨TE AMO✨🧡", time: 165 },


]; 
// Animar las letras
function updateLyrics() {
  var time = (audio.currentTime);
  var currentLine = lyricsData
    .filter((line) => time >= line.time)
    .pop();

if (currentLine) {
    lyrics.style.opacity = 1;
    lyrics.innerHTML = currentLine.text;
  } else {
    lyrics.style.opacity = 0;
  }
}

setInterval(updateLyrics, 500);
