"use strict";
const books=[
  {
    "id": 1,
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee",
    "price": 1299,
    "genre": "Literary fiction",
    "description": "A story of childhood and racial injustice in the American South.",
    "color": "#b97046"
  },
  {
    "id": 2,
    "title": "1984",
    "author": "George Orwell",
    "price": 1399,
    "genre": "Dystopian",
    "description": "A novel about surveillance, power and totalitarian control.",
    "color": "#ab455b"
  },
  {
    "id": 3,
    "title": "Pride and Prejudice",
    "author": "Jane Austen",
    "price": 1099,
    "genre": "Romance",
    "description": "A novel of manners, relationships and social expectations.",
    "color": "#725b9c"
  },
  {
    "id": 4,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "price": 1199,
    "genre": "Literary fiction",
    "description": "An exploration of ambition and the American Dream during the Jazz Age.",
    "color": "#357582"
  },
  {
    "id": 5,
    "title": "Harry Potter and the Sorcerer's Stone",
    "author": "J.K. Rowling",
    "price": 1499,
    "genre": "Fantasy",
    "description": "The beginning of a young wizard's magical adventure.",
    "color": "#916d36"
  },
  {
    "id": 6,
    "title": "The Catcher in the Rye",
    "author": "J.D. Salinger",
    "price": 1249,
    "genre": "Literary fiction",
    "description": "A coming-of-age novel about alienation and adolescence.",
    "color": "#5a795b"
  }
];
function createStore(books){
 const find=id=>books.find(b=>b.id===id);
 function filter(query="",genre="All",sort="featured"){const q=String(query).trim().toLowerCase(),rows=books.filter(b=>(genre==="All"||b.genre===genre)&&(b.title+" "+b.author+" "+b.description).toLowerCase().includes(q));if(sort==="low")rows.sort((a,b)=>a.price-b.price);if(sort==="high")rows.sort((a,b)=>b.price-a.price);if(sort==="title")rows.sort((a,b)=>a.title.localeCompare(b.title));return rows;}
 function normalize(raw){const m=new Map();if(Array.isArray(raw))for(const row of raw){if(!row||!find(row.id)||!Number.isInteger(row.qty)||row.qty<1)continue;m.set(row.id,Math.min(99,(m.get(row.id)||0)+row.qty));}return Array.from(m,([id,qty])=>({id,qty}));}
 function change(raw,id,delta){const rows=normalize(raw);if(!find(id)||!Number.isInteger(delta))return rows;const qty=Math.min(99,Math.max(0,(rows.find(r=>r.id===id)?.qty||0)+delta));return rows.filter(r=>r.id!==id).concat(qty?[{id,qty}]:[]);}
 function totals(raw){const rows=normalize(raw);return {count:rows.reduce((s,r)=>s+r.qty,0),subtotal:rows.reduce((s,r)=>s+find(r.id).price*r.qty,0)};}
 return {find,filter,normalize,change,totals};
}
if(typeof module!=="undefined"&&module.exports)module.exports={books,createStore};
if(typeof document!=="undefined")document.addEventListener("DOMContentLoaded",()=>{
const store=createStore(books),get=id=>document.getElementById(id),key="bookshelf-cart-v1",money=c=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(c/100);
let cart=[];try{cart=store.normalize(JSON.parse(localStorage.getItem(key)||"[]"));}catch{}
const node=(tag,text,cls)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;};
const button=(text,fn,cls)=>{const b=node("button",text,cls);b.type="button";b.addEventListener("click",fn);return b;};
function notify(text){get("notice").textContent=text;}
function save(){try{localStorage.setItem(key,JSON.stringify(cart));}catch{notify("Browser storage unavailable; cart is temporary.");}renderCart();}
function renderBooks(){const rows=store.filter(get("search").value,get("genre").value,get("sort").value),list=get("book-list");list.replaceChildren();get("result-count").textContent=rows.length+" books";get("empty").hidden=rows.length>0;
for(const b of rows){const col=node("div",undefined,"col-md-4 col-lg-3"),card=node("article",undefined,"book-card"),cover=node("div",undefined,"book-cover"),info=node("div",undefined,"book-info");cover.style.setProperty("--cover",b.color);cover.setAttribute("aria-hidden","true");cover.append(node("small","BOOKSHELF / CONCEPT COVER"),node("strong",b.title),node("small",b.author));info.append(node("p",b.genre,"genre"),node("h3",b.title),node("p",b.author),node("p",b.description,"description"),node("strong",money(b.price),"price"),button("Add to cart",()=>{cart=store.change(cart,b.id,1);save();notify(b.title+" added to your cart.");}));card.append(cover,info);col.append(card);list.append(col);}}
function renderCart(){const sums=store.totals(cart),list=get("cart-items");list.replaceChildren();get("cart-count").textContent=sums.count;get("subtotal").textContent=money(sums.subtotal);get("checkout").disabled=!sums.count;if(!cart.length)list.append(node("p","Your cart is empty."));
for(const row of cart){const b=store.find(row.id),item=node("article",undefined,"cart-row"),controls=node("div",undefined,"quantity");item.append(node("h3",b.title),node("p",money(b.price)+" each · "+money(b.price*row.qty)));for(const [label,delta] of [["−",-1],["+",1]]){const btn=button(label,()=>{cart=store.change(cart,b.id,delta);save();},"secondary");btn.setAttribute("aria-label",(delta<0?"Decrease ":"Increase ")+b.title+" quantity");controls.append(btn);if(delta<0)controls.append(node("span",String(row.qty)));}controls.append(button("Remove",()=>{cart=cart.filter(r=>r.id!==b.id);save();},"secondary"));item.append(controls);list.append(item);}}
for(const id of ["search","genre","sort"])get(id).addEventListener(id==="search"?"input":"change",renderBooks);
get("reset").addEventListener("click",()=>{get("search").value="";get("genre").value="All";get("sort").value="featured";renderBooks();get("search").focus();});
get("checkout").addEventListener("click",()=>{if(store.totals(cart).count)notify("Checkout preview complete. No payment was collected and no order was placed.");});
get("filters").hidden=false;renderBooks();renderCart();
});