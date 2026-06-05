const promesa = Notification.requestPermission();
promesa.then(function(parametro){
    if (parametro === 'granted'){
        console.log("Has dicho si");
    }
    else
        console.log("Has dicho no");
});
promesa.catch(function(error){
    console.log(error);
});
promesa.finally(function(){
    console.log("Todo listo");
});

const usuario = document.querySelector("#Usuario");
const contraseña = document.querySelector("#Contraseña")
const boton = document.querySelector("#Button");
boton.addEventListener('click', press);
usuario.addEventListener('input', usuarioLog);
contraseña.addEventListener('input', contraseñaLog)
let token1 = 0;
let token2 = 0;
function press(){
    if((token1 + token2) === 2){
    return alert("Bienvenido")
}
else
    return alert("Credenciales invalidad");
}

function usuarioLog(){
    if(usuario.value === "Marelin")
     return window.location.href = "Gato.Html";
    
    if(usuario.value === "Alexander" || usuario.value ==="Alessandra"){
         token1 = 1;
    }
  else
   return token1 = 0;   

  if(usuario.value === "Marelin"){
     window.location.href = "Gato.Html";
  }
}

function contraseñaLog(){
    if(contraseña.value === "123456"){
        return token2 = 1;

    }
    else
        return token2 = 0;
}
