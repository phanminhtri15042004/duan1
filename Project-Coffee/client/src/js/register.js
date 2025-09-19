import { auth, db } from './firebase-config.js'
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";



const inpUsername = document.querySelector('#username');
const inpEmail = document.querySelector('#email');
const inpPassword = document.querySelector('#password');
const inpConfimPassword = document.querySelector('#confirm-password');
const registerForm = document.querySelector('#register-form');
const handleRegister = function (event) {
    event.preventDefault();
    let username = inpUsername.value.trim();
    let email = inpEmail.value;
    let password = inpPassword.value;
    let confirmPwd = inpConfimPassword.value;
    let role_id = 2;
    if (!username || !email || !password || !confirmPwd) {
        alert('Vui lòng nhập đầy đủ các thông tin');
        return;
    }
    if (password !== confirmPwd) {
        alert('mật khẩu không khớp');
        return;
    }
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            const userData = {
                username,
                email,
                password,
                role_id,
                balance: 0,
            }
            return addDoc(collection(db, "user"), userData);
        })
        .then(() => {
            alert('Đăng kí thành công');
            window.location.href = "login.html";
        })
        .catch((e) => {
            alert('Loi' + e.message)
        })
}
registerForm.addEventListener('submit', handleRegister);