const detailContainer = document.querySelector('.detail-container');
const btnAddCart = document.getElementById('addCart');
const cartItem = document.querySelector('.cart');
const header__accountCart= document.querySelector('.header__account');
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
});

const getDetailProduct = async () => {
    const path = new URLSearchParams(window.location.search);
    const productId = path.get('id');
    const respone = await fetch('../../data.json');
    const data = await respone.json();
    const findProductId = data.find(item => item.id.toString() === productId.toString())
    detailContainer.innerHTML =
        `
    <div class="detail">
            <div class="detail-image">
                <img src="../../${findProductId.img}" alt="${findProductId.title}">
            </div>
            <div class="detail-info">
                <h2>${findProductId.title}</h2>
                <p>${findProductId.description}</p>
                <div class="detail-price">
                    Price:
                    <span class="price">$${findProductId.price}</span>
                </div>
            </div>
    </div>
    `
    btnAddCart.addEventListener('click', () => {
        const cart = JSON.parse(localStorage.getItem('cart'));
        const users = JSON.parse(localStorage.getItem('users'));

        if(!users){
            alert("Bạn cần đăng nhập để thực hiện các tính năng");
            window.location.href="../authenticate/login_signup.html";
        }

        if (cart) {
            const item = cart.findIndex(item => item.id === findProductId.id);
            if (item != -1) {
                cart[item].count++;
            } else {
                cart.push({ id: findProductId.id, count: 1 });
            }
            localStorage.setItem('cart', JSON.stringify(cart));
        } else {
            const cart = [
                {
                    id: findProductId.id,
                    count: 1
                }
            ]
            localStorage.setItem('cart', JSON.stringify(cart));
        }
        setCartItem();
    });
}

const setCartItem = () => {
    const cart = JSON.parse(localStorage.getItem('cart'));
    if (cart && cart.length > 0) {
        cartItem.innerHTML =
        `
        <p class="cart-item">${cart.length}</p>
                <i class="fa-solid fa-bag-shopping"></i>
        `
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
header__accountCart.addEventListener('click', logout);
setCartItem();
getDetailProduct();