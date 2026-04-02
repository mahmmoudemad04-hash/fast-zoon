st
const TAX = 0.14;
const DISCOUNT = 10;

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartOpen = false;

/* صفحات */
function showPage(id){
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* السلة */
function addToCart(name, price){
  let item = cart.find(i => i.name === name);

  if(item){
    item.qty++;
  }else{
    cart.push({name, price, qty:1});
  }

  saveCart();
  updateCart();
}

function updateCart(){
  const box = document.getElementById("cartItems");
  box.innerHTML = "";

  let sub = 0;

  cart.forEach((item,i)=>{
    sub += item.price * item.qty;

    box.innerHTML += `
      <div class="d-flex justify-content-between mb-2">
        <span>${item.name} × ${item.qty}</span>
        <button class="btn btn-sm btn-danger" onclick="removeItem(${i})">✖</button>
      </div>
    `;
  });

  let tax = sub * TAX;
  let discount = sub >= 100 ? DISCOUNT : 0;
  let total = sub + tax - discount;

  document.getElementById("subTotal").innerText = sub;
  document.getElementById("tax").innerText = tax.toFixed(2);
  document.getElementById("discount").innerText = discount;
  document.getElementById("totalPrice").innerText = total.toFixed(2);
  document.getElementById("cartCount").innerText =
    cart.reduce((s,i)=>s+i.qty,0);
}

function removeItem(i){
  cart.splice(i,1);
  saveCart();
  updateCart();
}

function toggleCart(){
  cartOpen = !cartOpen;
  document.getElementById("cart").style.display = cartOpen ? "block" : "none";
}

function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

/* بحث */
function filterMenu(){
  let v = document.getElementById("searchBox").value.toLowerCase();
  document.querySelectorAll(".menu-item").forEach(i=>{
    i.style.display = i.dataset.name.includes(v) ? "block" : "none";
  });
}

/* بيانات العميل */
function saveClient(){
  localStorage.setItem("clientName", name.value);
  localStorage.setItem("clientPhone", phone.value);
  localStorage.setItem("clientAddress", address.value);
  alert("✔ تم الحفظ");
}

/* واتساب */
function sendCartToWhatsApp(){
  if(cart.length === 0) return alert("السلة فاضية");

  let msg = "طلب جديد%0A";
  cart.forEach(i=>{
    msg += `${i.name} × ${i.qty}%0A`;
  });
  msg += `الإجمالي: ${totalPrice.innerText} ج`;

  window.open(`https://wa.me/01149350744?text=${msg}`,"_blank");
}

updateCart()
b