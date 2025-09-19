import { TMDB_API_KEY } from "./config.js"
import {auth, db} from "./config.js"
import { onAuthStateChanged} from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js"
import {displayUserInfo} from "./main.js"
import { collection, addDoc, getDocs, onSnapshot, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js"; 



const urlParams = new URLSearchParams(window.location.search);
const movieId = urlParams.get('id');
if (!movieId) {
  window.location.href = 'index.html'
}

// Lấy thông tin chi tiết từ API
const fetchMovieDetail = async () => {
  const respones = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}`)
  const data = await respones.json()
  return data;
}

// Lấy danh sách diễn viên từ API
const fetchCast = async () => {
  const respones = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${TMDB_API_KEY}`)
  const data = await respones.json()
  return data.cast;
}


// Lấy danh sách phim tương tự
const fetchSimilarMovie = async () => {
  const respones = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/similar?api_key=${TMDB_API_KEY}`)
  const data = await respones.json()
  return data.results;
}

// hiển thị thông tin chi tiết của Phim
const displayMovieDetails = (movie) => {
  document.getElementById('preview-img').src = `https://image.tmdb.org/t/p/w300/${movie.poster_path}`;
  document.getElementById('movie-title').innerText = movie.title;
  document.getElementById('movie-description').innerText = movie.overview;
  document.getElementById('watch-now-btn').href = `https://www.youtube.com/results?search_query=${movie.title}+trailer`;
}

// hàm hiển thị danh sách diễn viên
const displayCast = (cast) => {
  const castGrid = document.getElementById('casts-grid');
  castGrid.innerHTML = "";
  castGrid.innerHTML = cast.map(movie => {
    return `
    <div>
    <img src="https://image.tmdb.org/t/p/w200/${movie.profile_path}" alt="${movie.name}">
    <p>${movie.name}</p>
    <p>${movie.character}</p>
    </div>
    `
  }).join('');
}

//hàm hiển thị danh sách phim tương tự
const displaySimilarMovie = (movies) => {
  const similarMovie = document.getElementById('similar-movie');
  similarMovie.innerHTML = "";
  if (movies.length > 0) {
    similarMovie.innerHTML = movies.map(movie => {
      return `
       <a href="./info.html?id=${movie.id}" class="swiper-slide">
            <img src="https://image.tmdb.org/t/p/w200/${movie.poster_path}" alt="${movie.title}">
            <p>${movie.title}</p>
       </a> 
      `
    }).join('');
  }
}
fetchMovieDetail().then(displayMovieDetails);
fetchCast().then(displayCast);
fetchSimilarMovie().then(displaySimilarMovie);



// Hàm xử lý bình sự kiện bình luận
const handleCommentSubmit= function (event){
  event.preventDefault();
  const commentInput = document.getElementById('comment-input');
  const commentText = commentInput.value.trim();
  if(commentText){
    addDoc(
      collection(db, `movie-comment-${movieId}`),
      {
        title: commentText,
        user:{
          uid: auth.currentUser.uid,
          displayName: auth.currentUser.email,
          photoURL: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(auth.currentUser.email || "Guest")}`
        },
        createAt: serverTimestamp()
      }
    );
    commentInput.value='';
  }
}

// Hàm lấy dữ liệu
const fetchComment = async ()=>{
  try {
    const q = query(
      collection(db, `movie-comment-${movieId}`),
      orderBy("createAt", "desc")
    );

    // Hàm truy vấn liên tục
    const onsnapshot = onSnapshot(q, (querySnapshot)=>{
      const comment =[] ;
      querySnapshot.forEach((doc)=>{
        comment.push(doc.data());
      });

      displayComment(comment);
    });
  } catch (error) {
    console.error("Error", e);
  }
}



// Hàm hiển thị bình luận
const displayComment = function(comments){
  const conmmentContainer = document.getElementById('comments');
  conmmentContainer.innerHTML='';
  conmmentContainer.innerHTML = comments.map(cmt =>{
    return `
    <div class="comment-content">
                    <img  id="avatar-comment" src="${cmt.user.photoURL}" alt="avatar">
                    <div class="comment-item">
                        <div class="comment-text">
                            <strong>${cmt.user.displayName}</strong>
                            <p>${cmt.title}</p>
                        </div>
                        <p>${new Date(cmt.createAt.seconds * 1000).toLocaleString()}</p>
                    </div>
                </div>
    `;
  }).join('');
}

onAuthStateChanged(auth, (user)=>{
  if(user){
    document.getElementById('comment-box-container').innerHTML=
    `
     <img id="avatar-comment" src="${`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(user.email || "Guest")}`}" alt="avatar">
                <form id="comment-form" action="">
                    <input id="comment-input" type="text" placeholder="Add your Comment..." required >
                    <button type="submit"><i class="fa-regular fa-paper-plane"></i></button>
                </form>
    `;
    document.getElementById('comment-form').addEventListener('submit', handleCommentSubmit);
  }else{
    document.getElementById('comment-box-container').innerHTML =`
      <p> You need to be logged in to comment. </p>
    `;
  }
})
fetchComment();






auth.onAuthStateChanged(user =>{
  displayUserInfo(user);
})






const swiper = new Swiper('.swiper', {
  spaceBetween: 30,
  autoplay: { delay: 5000, disableOnInteraction: true },
  slidesPerView: "auto",
  loop: true,
  slidesPerGroupAuto: true,

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});