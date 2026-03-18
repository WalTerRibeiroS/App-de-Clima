const climaFormulario = document.querySelector(".climaFormulario");
const cidadeInput = document.querySelector(".cidadeInput");
const card = document.querySelector(".card");
const apikey = "1bf7b7f40fcaeca28d05d01e64a00cec";

climaFormulario.addEventListener("submit",  async evento => {

        evento.preventDefault();

        const cidade = cidadeInput.value

        if(cidade){
            try{
                const climaData = await pegarDataClima(cidade)
                displayDataClimaInfo(climaData)
            }
            catch(error){
                console.error(error);
                displayError(error);
            }
        }
        else{
            displayError("Coloque uma cidade")
        }
});

async function pegarDataClima(cidade){

        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${apikey}`;

        const resposta = await fetch(apiUrl);

        if(!resposta.ok){
            throw new Error ("Nao foi possivel buscar o clima");
        }

        return await resposta.json();
}

function displayDataClimaInfo(data){

    const {name: city, 
           main:{temp, humidity}, 
           weather: [{description, id}]} = data;

    card.textContent = "";
    card.style.display = "flex";

    const cidadeDisplay = document.createElement("h1");
    const temperaturaDisplay = document.createElement("p");
    const humidadeDisplay = document.createElement("p");
    const detalhesDisplay = document.createElement("p");
    const emojiDoTempo = document.createElement("p");

    cidadeDisplay.textContent = city;
    temperaturaDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    humidadeDisplay.textContent = `${humidity}% de humidade`;
    detalhesDisplay.textContent = description;
    emojiDoTempo.textContent = gerarEmojiDeClima(id);

    cidadeDisplay.classList.add("cidadeDisplay");
    temperaturaDisplay.classList.add("temperaturaDisplay");
    humidadeDisplay.classList.add("humidadeDisplay");
    detalhesDisplay.classList.add("detalhesDisplay");
    emojiDoTempo.classList.add("emojiDoTempo");

    card.appendChild(cidadeDisplay);
    card.appendChild(temperaturaDisplay);
    card.appendChild(humidadeDisplay);
    card.appendChild(detalhesDisplay);
    card.appendChild(emojiDoTempo);
    
}

function gerarEmojiDeClima(IdDoClima){

    switch(true){
        case (IdDoClima >= 200 && IdDoClima < 300):
            return "⛈️";
        case (IdDoClima >= 300 && IdDoClima < 400):
            return "🌧️";
        case (IdDoClima >= 500 && IdDoClima < 600):
            return "🌧️";
        case (IdDoClima >= 600 && IdDoClima < 700):
            return "❄️";
        case (IdDoClima >= 700 && IdDoClima < 800):
            return "🌫️";
        case (IdDoClima === 800):
            return "☀️";
        case (IdDoClima >= 801 && IdDoClima < 810):
            return "☁️";
        default:
            return "❓";
    } 
}

function displayError(mensagem){

    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = mensagem;
    errorDisplay.classList.add("errorDisplay");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}