document.querySelectorAll('.info-item .btn').forEach(function(button){
    button.addEventListener('click', function(){
        document.querySelector('.container').classList.toggle('log-in');
    });
});

function register(event){
    event.preventDefault();
    let username =document.getElementById('regUsername').value.trim();
    let password = document.getElementById('regPassword').value.trim();
    let email =document.getElementById('regEmail').value.trim();
    let fullname=document.getElementById('regFullname').value.trim();
    let regMessage=document.getElementById('regMessage');


    let lowerCaseLater =/[a-z]/g;
    let upperCaseLater =/[A-Z]/g;
    let numbers =/[0-9]/g;

    regMessage.style.color="red"
    if(!username || !password || !email || !fullname){
        regMessage.innerText="Please fill in all fiels";
        return;
    }

    if(password.length <8){
        regMessage.innerText="Password phải có ít nhất 8 ký tự";
        return;
    }
    if(!lowerCaseLater.test(password)){
        regMessage.innerText="Password phải có một chữ thường";
        return;
    }
    if(!upperCaseLater.test(password)){
        regMessage.innerText="Password phải có một chữ in hoa";
        return;
    }
    if(!numbers.test(password)){
        regMessage.innerText="Password phải có một chữ số ";
        return;
    }

    let user ={
        username: username,
        password: password,
        email: email,
        fullname: fullname,
    };
    let users=localStorage.getItem('users') ? JSON.parse(localStorage.getItem('users')) : {};

    if(users[username]){
        regMessage.innerText ='Username already exists';
    }else{
        users[username] = user;
        localStorage.setItem('users', JSON.stringify(users));
        regMessage.innerText='Dang ky thanh cong';
        regMessage.style.color='green'
    }
}

function login(event){
    event.preventDefault();

    let username=document.getElementById('loginUsername').value.trim();
    let password=document.getElementById('loginPassword').value.trim();
    let loginMessage = document.getElementById('loginMessage');

    let users = localStorage.getItem('users') ? JSON.parse(localStorage.getItem('users')) : {};
    let storedUser = users[username];

    if(storedUser && storedUser.password === password){
        localStorage.setItem('loggedInUser',JSON.stringify(storedUser));
        window.location.href='../../index.html'
        
    }else{
        loginMessage.innerText='KHONG CO TAI KHOAN'
        loginMessage.style.color='red';
    }
}

