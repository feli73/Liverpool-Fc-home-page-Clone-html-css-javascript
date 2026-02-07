
// NAVBAR BUTTON

const menuButton = document.getElementById('menu-btn');
const navbarUl = document.querySelector('.navbar-ul');
const menuClose = document.querySelector('.menu-close');

menuButton.addEventListener('click', () => {


 navbarUl.classList.add('active');
 document.body.classList.add("menu-open")

})


menuClose.addEventListener('click', () => {

 navbarUl.classList.remove('active');

  document.body.classList.remove("menu-open")


})





// STORE CATEGORIES

const products = [

    {id: 1 , name:'LFC ADIDAS MENS 25/26 HOME JERSEY', category:  'kit' , price: 68.00, img: './IMG/store/card-store-1.jpg' },
    {id: 2,  name: 'LFC ADIDAS MENS 25/26 AWAY JERSEY', category: 'kit'  , price: 85.00, img: './IMG/store/card-store-2.jpg'},
    {id: 3,  name: 'LFC ADIDAS MENS 25/26 AWAY JERSEY', category: 'kit'  , price: 85.00, img: './IMG/store/card-store-3.jpg'},
    {id: 4,  name: 'LFC ADIDAS YOUTH 25/26 HOME JERSEY', category: 'kit'  , price: 60.00, img: './IMG/store/card-store-4.jpg'},
    {id: 5,  name: 'LFC ADIDAS YOUTH 25/26 AWAY JERSEY', category: 'kit'  , price: 60.00, img: './IMG/store/card-store-5.jpg'},
    {id: 6,  name: 'LFC CHAMPIONS WATCH', price: 250.00, category: 'gifts'  , img: './IMG/store/card-store-6.jpg'},
    {id: 7,  name: 'LFC MULE SPLIPPERS RED', price: 18.00, category: 'gifts'  , img: './IMG/store/card-store-7.jpg'},
    {id: 8,  name: 'LFC GUESS WHO', price: 25.00, category: 'gifts'  , img: './IMG/store/card-store-8.jpg'},
    {id: 9,  name: 'LFC ADULTS RETRO 2005 ISTANBUL SHIRT', category: 'gifts'  , price: 55.00, img: './IMG/store/card-store-9.jpg'},
    {id: 10,  name: 'LFC 9PK CREST BADGE SET', price: 25.00, category: 'gifts'  , img: './IMG/store/card-store-10.jpg'},
    {id: 11,  name: 'LFC ADULTS ISTANBUL 2005 TEE BLACK', category: 'sale'  , price: 14.00, img: './IMG/store/card-store-11.jpg'},
    {id: 12,  name: 'LFC ADIDAS MENS 25/26 SHORT SLEEVE PRE-MATCH SHIRT BLACK', category: 'sale'  , price: 48.00, img: './IMG/store/card-store-12.jpg'},
    {id: 13,  name: 'LFC ADIDAS MENS 25/26 HOME SHORT SLEEVE GOALKEEPER JERSEY', category: 'sale'  , price: 68.00, img: './IMG/store/card-store-13.jpg'},
    {id: 14,  name: 'LFC RETRO MENS 87-88 THIRD SHIRT', price: 38.00, category: 'sale'  , img: './IMG/store/card-store-14.jpg'},
    {id: 15,  name: 'LFC EST.1982 ADULTS OVERHOOD HOODIE BLACK', price: 27.50, category: 'sale'  , img: './IMG/store/card-store-15.jpg'},

]


const kit = document.getElementById('kit');
const gifts = document.getElementById('gifts');
const sale = document.getElementById('sale');
const card = document.getElementById('store-card') 


function showCategory(category) {

  card.innerHTML = '';

  const newProductos = products.filter(el => el.category === category)

  newProductos.forEach(el => {

 const model = `
   <div class="store-card">
   <img src=${el.img} class="store-img" alt="card-1">
   <div class="card-price">
    <p class="card-price-title">${el.name}</p>
    <P class="card-price-number">£ ${el.price}</P>
    <button class="card-price-button">COMPRAR AHORA ></button>
   </div>
  </div>`

  
  card.innerHTML += model;  //

  })

}

showCategory('kit')

kit.addEventListener('click', () => {  showCategory('kit') })
gifts.addEventListener('click', () => {  showCategory('gifts') })
sale.addEventListener('click', () => {  showCategory('sale') })




// SLIDER //

const slider = document.querySelectorAll('.slider');

slider.forEach(el => {

let isDown = false;
let startX;
let scrollLeft;

el.addEventListener('mousedown', (e) => {
  isDown = true;
  el.classList.add('active'); 
  startX = e.pageX - el.offsetLeft;
  scrollLeft = el.scrollLeft;
});

el.addEventListener('mouseleave', () => {
  isDown = false;
  el.classList.remove('active');
});

el.addEventListener('mouseup', () => {
  isDown = false;
  el.classList.remove('active');
});

el.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - el.offsetLeft;
  const walk = (x - startX) * 2; 
  el.scrollLeft = scrollLeft - walk;
});

})












