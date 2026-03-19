const form=document.getElementById("form");

form.addEventListener("submit",e=>{e.preventDefault();
    const nombre=form.nombre.value.trim();
    const email=form.email.value.trim();
    const direccion=form.direccion.value.trim();
    if(!nombre||!email||!direccion){
    alert("Completar campos");
    return; 
}

    localStorage.removeItem("carrito");
    Toastify({text:"Compra realizada con éxito",
    duration:2000,
    gravity:"top",
    position:"right",
    style:{background:"green"}
    }).showToast();form.reset();
});
