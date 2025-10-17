let votosMinecraft=0;
let votosRoblox=0;

sumarLikeMinecraft=function(){
    let like;
    let like1;
    let likeResult;
    let entero;
    let cmpRe;
    //RECUPERAR 
    like = document.getElementById("lblMinecraft");
    like1 = like.innerText;
    //CONVERTIR A ENTERO
    entero = parseInt(like1);
    //OPERACIÓN
    likeResult = entero + 1;
    //MOSTRAR EN PANTALLA
    votosMinecraft = document.getElementById("lblMinecraft");
    votosMinecraft.innerText = likeResult;

}
sumarCorazonMinecraft=function(){
    let like;
    let like1;
    let likeResult;
    let entero;
    let cmpRe;
    //RECUPERAR 
    like = document.getElementById("lblMinecraft");
    like1 = like.innerText;
    //CONVERTIR A ENTERO
    entero = parseInt(like1);
    //OPERACIÓN
    likeResult = entero + 5;
    //MOSTRAR EN PANTALLA
    votosMinecraft = document.getElementById("lblMinecraft");
    votosMinecraft.innerText = likeResult; 
}


restarLikeMinecraft=function(){
    let like;
    let like1;
    let likeResult;
    let entero;
    let cmpRe;
    //RECUPERAR 
    like = document.getElementById("lblMinecraft");
    like1 = like.innerText;
    //CONVERTIR A ENTERO
    entero = parseInt(like1);
    //OPERACIÓN
    likeResult = entero - 1;
    //MOSTRAR EN PANTALLA
    votosMinecraft = document.getElementById("lblMinecraft");
    votosMinecraft.innerText = likeResult;

}
sumarLikeRoblox=function(){
    let like;
    let like1;
    let likeResult;
    let entero;
    let cmpRe;
    //RECUPERAR 
    like = document.getElementById("lblRoblox");
    like1 = like.innerText;
    //CONVERTIR A ENTERO
    entero = parseInt(like1);
    //OPERACIÓN
    likeResult = entero + 1;
    //MOSTRAR EN PANTALLA
    votosRoblox= document.getElementById("lblRoblox");
    votosRoblox.innerText = likeResult;
}


sumarCorazonRoblox=function(){
    let like;
    let like1;
    let likeResult;
    let entero;
    let cmpRe;
    //RECUPERAR 
    like = document.getElementById("lblRoblox");
    like1 = like.innerText;
    //CONVERTIR A ENTERO
    entero = parseInt(like1);
    //OPERACIÓN
    likeResult = entero + 5;
    //MOSTRAR EN PANTALLA
    votosRoblox = document.getElementById("lblRoblox");
    votosRoblox.innerText = likeResult;

}
restarLikeRoblox=function(){
    let like;
    let like1;
    let likeResult;
    let entero;
    let cmpRe;
    //RECUPERAR 
    like = document.getElementById("lblRoblox");
    like1 = like.innerText;
    //CONVERTIR A ENTERO
    entero = parseInt(like1);
    //OPERACIÓN
    likeResult = entero - 1;
    //MOSTRAR EN PANTALLA
    votosRoblox = document.getElementById("lblRoblox");
    votosRoblox.innerText = likeResult;

}