const API_URL = "https://rickandmortyapi.com/api/character";

// Detectar parámetros de la URL
const params = new URLSearchParams(window.location.search);
const nameParam = params.get("name");


const container = document.getElementById("cardsContainer");
const detailContainer = document.getElementById("cardDetailed");

const searchButton = document.getElementById("searchButton");
const searchInput = document.getElementById("searchBar");
const backButton = document.getElementById("buttonBack");


function renderCharacters(characters) {
    if (!container) return;

    container.innerHTML = "";

    characters.forEach(character => {
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <h3>${character.name}</h3>
            <img src="${character.image}">
            <p>Status: ${character.status}</p>
            <p>Type: ${character.type}</p>
            <p>Origin: ${character.origin.name}</p>
        `;

        container.appendChild(div);

        div.addEventListener("click", function () {
            window.location.href = `card.html?name=${encodeURIComponent(character.name)}`;
        });
    });
}


function getCharacters(name = "") {
    if (!container) return;

    let url = API_URL;

    if (name) {
        url += `/?name=${name}`;
    }

    fetch(url)
        .then(res => res.json())
        .then(data => renderCharacters(data.results))
        .catch(() => {
            container.innerHTML = "<p>No se encontraron resultados</p>";
        });
}


function getCharacterDetail(name) {
    if (!detailContainer) return;

    fetch(`${API_URL}/?name=${name}`)
        .then(res => res.json())
        .then(data => {
            const character = data.results[0];
            const episodesHTML = character.episode.map(ep => {
                return `<p>${ep}</p>`;
            }).join("");

            detailContainer.innerHTML = `
                <div class="cardSectionTop">
                    <img src="${character.image}" class="character-img">
                    <div class="card">
                        <h2>${character.name}</h2>
                        <p>Status: ${character.status}</p>
                        <p>Type: ${character.type}</p>
                        <p>Species: ${character.species}</p>
                        <p>Origin: ${character.origin.name}</p>
                        <p>Gender: ${character.gender}</p>
                        <p>Created in the system at: ${character.created}</p>
                    </div>
                </div>
                <br></br>
                <div class="card cardEpisodes">
                    <h4>Lista de Episodios:</h4>
                    ${episodesHTML}
                </div>
            `;
        })
        .catch(() => {
            detailContainer.innerHTML = "<p>Error en el personaje</p>";
        });
}



if (nameParam) {
    getCharacterDetail(nameParam);
} else {
    getCharacters();
}


if (searchButton) {
    searchButton.addEventListener("click", function () {
        const value = searchInput.value.trim();
        getCharacters(value);
    });
}

backButton.addEventListener("click", function(){
    window.location.href = "dashboard.html"
});