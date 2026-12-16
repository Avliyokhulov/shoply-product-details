const increaseBtn = document.querySelector('.increase_btn');
const decreaseBtn = document.querySelector('.decrease_btn');
const quantityNum = document.querySelector('.quantity_num');
// images
const sideImages = document.querySelectorAll('.card_side_img');
const mainBigImage = document.querySelector('.card_big_image');
// favourite button
const favouriteBtn = document.querySelector('.card_favourite_btn button');
let isFavourite = false;

//add to card button
const addToCartBtn = document.querySelector('.add_card_section button');
const cartCount = document.querySelector('.cart_count');
let addToCartNum = 0;

// card notification
const cardNotification = document.querySelector('.cart_notification');
let notificationTimer = null;

let quantity = 1;

// plus and minus buttons click
increaseBtn.addEventListener('click',() => {
    quantity++;
    quantityNum.textContent = quantity;
});
decreaseBtn.addEventListener('click',() => {
    if(quantity > 1){
        quantity--;
        quantityNum.textContent = quantity;
    }
});

// images click
sideImages.forEach((sideImage) => {
    sideImage.addEventListener('click', () => {
       const tempSrc = mainBigImage.src;
       const tempAlt = mainBigImage.alt;
        

       mainBigImage.src = sideImage.src;
       mainBigImage.alt = sideImage.alt;

       sideImage.src = tempSrc;
       sideImage.alt = tempAlt;
    });
});

// favourite button click
favouriteBtn.addEventListener('click', () => {
    isFavourite = !isFavourite;

    favouriteBtn.setAttribute('aria-pressed', isFavourite);
    favouriteBtn.classList.toggle('active');
}); 

// add to cart button click
addToCartBtn.addEventListener('click',() => {
    addToCartNum += quantity;
    cartCount.textContent = addToCartNum;
    
    cardNotification.classList.add('show');

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(() => {
        cardNotification.classList.remove('show');
    },2000);
});