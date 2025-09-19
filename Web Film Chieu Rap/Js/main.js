import {TMDB_API_KEY, auth} from "./config.js"
import { handleSignOut } from "./auth.js";
import { onAuthStateChanged} from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js"



document.querySelector('.menu-toggle').addEventListener('click', ()=>{
    const navContainer = document.querySelector('.nav-container');
    navContainer.classList.toggle('active');
})


const fetchTrending = async (timeWindow) =>{
    const url =`https://api.themoviedb.org/3/trending/movie/${timeWindow}?api_key=${TMDB_API_KEY}`;
    try {
        const respon= await fetch(url);
        if(!respon.ok){
            throw Error("Loi", respon.status)
        }
        const data = await respon.json();
        // console.log(data.results)
        return data.results;
    } catch (e) {
        console.log("Error", e)
    }
}

const displayTrendingMovie = (movies)=>{
    const movieTrend= document.getElementById('trend-movie');
    movieTrend.innerHTML='';

    movieTrend.innerHTML = movies.map(movie=>{
        return `
        <a href="./info.html?id=${movie.id}" class="swiper-slide">
                    <img src="https://image.tmdb.org/t/p/w200/${movie.poster_path}" alt="${movie.title}">
                    <p>${movie.title}</p>
                </a>
        `
    }).join("");
}

const fetchPopular = async () =>{
    let url=`https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}`;
    try {
        let resp = await fetch(url);
        if(!resp.ok){
            throw new Error("Error", resp.status)
        }
        let data = await resp.json();
        console.log(data.results)
        return data.results;
    } catch (e) {
        console.log("Error", e)
    }
}

const displayPopular = (movies)=>{
    const popularMovie = document.getElementById('popular-movie');
    popularMovie.innerHTML = '';

    popularMovie.innerHTML = movies.map(item=>{
        return `
        <a href="./info.html?id=${item.id}" class="movie-cart">
                <img src="https://image.tmdb.org/t/p/w200/${item.poster_path}" alt="${item.title}">
                <p>${item.title}</p>
            </a>
        `
    }).join("");
}
fetchTrending('day').then(displayTrendingMovie)
fetchPopular().then(displayPopular)





export const displayUserInfo = (user) =>{
    const avatarContainer = document.getElementById('avatar-action-container');
    if(user){
        const avatarURL = `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(user.email || "Guest")}`;
        avatarContainer.innerHTML = `
        <div class="user-info">
        <img src="${avatarURL}" alt="avatar" class="user-avatar"/>
        <p>${user.email}</p>
        <button class="action-button" id="logout-button">Logout</button>
        </div>
        `;
        document.getElementById('logout-button').addEventListener('click', handleSignOut);
    }else{
        avatarContainer.innerHTML=`
        <i class="fa-regular fa-user" id="login-icon"></i>
        `;
        document.getElementById('login-icon').addEventListener('click',()=>{
            window.location.href="login.html";
        })
    }
}


auth.onAuthStateChanged(user =>{
    displayUserInfo(user);
})





const swiper = new Swiper('.swiper', {
    spaceBetween: 30,
    autoplay: {delay: 5000, disableOnInteraction: true},
    slidesPerView: "auto",
    loop:true,
    slidesPerGroupAuto: true,

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});