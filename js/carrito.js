let carrito=JSON.parse(localStorage.getItem("carrito"))||[];
const cont=document.getElementById("carrito");
const totalEl=document.getElementById("total");
const btn=document.getElementById("vaciar");

function render(){
    cont.innerHTML="";
    let total=0;carrito.forEach(p=>{
    total+=p.precio*p.cantidad;

    const card=document.createElement("div");
    card.classList.add("card");
    const txt=document.createElement("p");
    txt.textContent=`${p.nombre} x${p.cantidad}`;

    const mas=document.createElement("button");
    mas.textContent="+";
    mas.classList.add("btn");
    mas.addEventListener("click",()=>{p.cantidad++;save();});

    const menos=document.createElement("button");
    menos.textContent="-";
    menos.classList.add("btn");
    menos.addEventListener("click",()=>{p.cantidad>1?p.cantidad--:eliminar(p.id);save();});

    const del=document.createElement("button");
    del.textContent="Eliminar";
    del.classList.add("btn","danger");
    del.addEventListener("click",()=>eliminar(p.id));
    card.append(txt,mas,menos,del);
    cont.appendChild(card);
    });
    totalEl.textContent="Total: $"+total;
}

function eliminar(id){
    carrito=carrito.filter(p=>p.id!==id);save();
}

function save(){
    localStorage.setItem("carrito",JSON.stringify(carrito));
    render();
}
btn.addEventListener("click",()=>{carrito=[];save();});
render();
