const products=document.querySelector('.products');
const accountname = document.getElementById('accountname');
const headerAccount= document.querySelector('.header__account');
window.addEventListener('DOMContentLoaded', ()=>{
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if(loggedInUser){
        document.getElementById('accountname').innerText= loggedInUser.username;
        document.querySelector('.header__account i').className ="fa fa-sign-out-alt";
    }else{
        document.querySelector('.header__account').innerHTML = `
    <i class="fa-solid fa-user"></i>
        <p id="accountname">Đăng nhập</p>
    `
    }
})
const getData = async () =>{
    const respone=await fetch('data.json');
    const data = await respone.json();
    if(data){
        products.innerHTML = data.map(item =>{
            return `
            <div class="product-item">
            <img src="${item.img}" alt="Chioaoa">
            <div class="product-info">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <a href="pages/detail/detail.html?id=${item.id}" class="btn">View</a>
            </div>
         </div>   
            `
        }).join('');
    }
}

function logout(){
    localStorage.removeItem('loggedInUser');
    document.querySelector('.header__account').innerHTML = `
    <i class="fa-solid fa-user"></i>
        <p id="accountname">Đăng nhập</p>
    `
    window.location.href="login_signup.html"
}
headerAccount.addEventListener("click", logout);
getData();