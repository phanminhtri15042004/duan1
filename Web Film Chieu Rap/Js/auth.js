import { auth } from './config.js'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut} from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js";

// Xử lý đăng nhập
const signIn = async() =>{
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();
    const reqMessage = document.getElementById('req-message');
    reqMessage.innerText="";
    reqMessage.style.color='red'
    if(!email || !password){
        reqMessage.innerText = 'Please fill in bold Email'
        return;
    }
    try {
        const results = await signInWithEmailAndPassword(auth,email,password);
        const userEmail = results.user.email;
        // console.log('Login successfull: ',userEmail);
        window.location.href = 'index.html';
        reqMessage.style.color='green';
        reqMessage.innerText ="Login successfull: ${userEmail}";
    } catch (error) {
        console.log("Error during sign In: ", error.message);
        alert('Login faild: '+ error.message);
    }
}

// Xử lý đăng ký
const signUp = async () =>{
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value.trim();
    const confirmpassword = document.getElementById('confirm-password').value.trim();
    const reqMessage =document.getElementById('req-message');
    reqMessage.innerText="";
    reqMessage.style.color='red'
    if(!email || !password || !confirmpassword){
        reqMessage.innerText = 'Please fill in all fields';
        return;
    }
    if(password !== confirmpassword){
        reqMessage.innerText='Password do not match!';
        return;
    }
    try {
        const results = await createUserWithEmailAndPassword(auth,email,password);
        const useremail = results.user.email;
        console.log("Signup successsfull: ", useremail);
        // alert('Account create successfully!');
        reqMessage.style.color='green';
        reqMessage.innerText="Account create successfully!";
        window.location.href='login.html';
    } catch (error) {
        console.log('Error dung sign Up: ', error.message);
        alert('Signup faild: '+ error.message);
    }
}

// Xử lý đăng xuất
export const handleSignOut = async ()=>{
    try {
        await signOut(auth);
        document.getElementById('avatar-action-container').innerHTML= `
              <i class="fa-regular fa-user" id="login-icon"></i>
        `
        window.location.href='login.html';
    } catch (error) {
        console.log("Error: ", error.message);
    }
}












if(document.getElementById('signup-form')){
    document.getElementById('signup-form').addEventListener('submit',(event)=>{
        event.preventDefault();
        signUp();
    })
}
if(document.getElementById('login-form')){
    document.getElementById('login-form').addEventListener('submit',(event)=>{
        event.preventDefault();
        signIn();
    })
}