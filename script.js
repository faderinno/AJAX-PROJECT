// Asetukset
const API_KEY = 'b29ec89ef9b30d9b506ea88425c10964'; // LASTFM API KEY
const BASE_URL = 'https://ws.audioscrobbler.com/2.0/';

// elementtien valinta
const searchBtn = document.querySelector('#searchBtn');
const artistInput = document.querySelector('#artistInput');
const resultsDiv = document.querySelector('#results');

// tapahtuma käsittelijät lisätty dynaamisesti
searchBtn.addEventListener('click', () => {
    const artist = artistInput.value;
    if (artist) {
        fetchAlbums(artist);
    }
});

// Funktio joka hakee dataa AJAX tominnolla
function fetchAlbums(artist) {
    const url = `${BASE_URL}?method=artist.gettopalbums&artist=${artist}&api_key=${API_KEY}&format=json`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            // tallentaa tuloksen muuttujan ja käsittelee sen
            const albums = data.topalbums.album;
            displayResults(albums);
        })
        .catch(error => {
            console.error('Virhe haussa!:', error);
            resultsDiv.innerHTML = '<p>Artisitia ei löytynyt! </p>';
        });
}

// Funktio joka näyttää datan käyttäjälle
function displayResults(albums) {
    resultsDiv.innerHTML = ''; // Tyhjentää vanhat tulokset

    albums.forEach(album => {
        // elementtien luonti dynaamisesti
        const card = document.createElement('div');
        card.className = 'album-card';

        // Valitaan kuva (valittuna on index 2 joka on suuri kuvake)
        const imgUrl = album.image[2]['#text'] || 'https://via.placeholder.com/150';

        card.innerHTML = `
            <img src="${imgUrl}" alt="${album.name}">
            <h3>${album.name}</h3>
            <p>Toistokerrat: ${album.playcount}</p>
            <a href="${album.url}" target="_blank">Lue lisää</a>
        `;
        
        resultsDiv.appendChild(card);
    });
}