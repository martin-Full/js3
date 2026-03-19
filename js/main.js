let productos=[];
let carrito=JSON.parse(localStorage.getItem("carrito"))||[];

const cont=document.getElementById("contenedor-productos");

fetch("./data/productos.json")
.then(r=>r.json())
.then(data=>{productos=data;render();});

function render(){ cont.innerHTML="";productos.forEach(p=>{
    const card=document.createElement("div");
    card.classList.add("card");
    const h=document.createElement("h3"); h.textContent=p.nombre;
    const pr=document.createElement("p"); pr.textContent="$"+p.precio;
    const btn=document.createElement("button");
    btn.textContent="Agregar";
    btn.classList.add("btn");
    btn.addEventListener("click",()=>agregar(p.id));
    card.append(h,pr,btn);
    cont.appendChild(card);
    });
}

function agregar(id){
    const prod=productos.find(p=>p.id===id);
    const ex=carrito.find(p=>p.id===id);
    ex?ex.cantidad++:carrito.push({...prod,cantidad:1});
    localStorage.setItem("carrito",JSON.stringify(carrito));
    Toastify({text:"Agregado",duration:1500}).showToast();
}
