import {TMDB_API_KEY} from './config.js'
import {auth} from "./config.js"
import { onAuthStateChanged} from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js"
import {displayUserInfo} from "./main.js"



document.getElementById('search-form').addEventListener('submit', (event)=>{
    event.preventDefault();
    const query = document.getElementById('search-input').value.trim();
    if(query){
        fetchMovie(query).then(displayMovie);
    }
});

// Hàm lây dữ liệu từ API
const fetchMovie = async (query)=>{
    const respone = await fetch(`https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=${TMDB_API_KEY}`);
    const data = await respone.json();
    return data.results;
}

// Hàm hiển thị dữ liệu
const displayMovie = (movies)=>{
    const movieList = document.getElementById('movies');
    movieList.innerHTML='';
    if(movieList.length == 0){
        movieList.innerHTML = '<h2> No movies found </h2>';
        return;
    }
    movies.forEach(movie => {
        const movieCard = document.createElement('a');
        movieCard.classList.add('movie-item');
        movieCard.setAttribute('href', `./info.html?id=${movie.id}`);
        movieCard.innerHTML = `
              <img src="https://image.tmdb.org/t/p/w200/${movie.poster_path}">
              <p>${movie.title}</p>
        `;
        movieList.appendChild(movieCard);
    });
}

auth.onAuthStateChanged(user =>{
    displayUserInfo(user);
})