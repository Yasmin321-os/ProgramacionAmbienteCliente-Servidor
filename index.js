const express=require("express");
const app =express();
app.get("/",function(req,res){
    res.send("Hola mundo");
});
app.get("/Saludo",function(req,res){
    res.send("Hola Yasmin");
});

app.get("/Despedida",function(req,res){
    res.send("Hasta pronto");
});

//

//app.get("*",function(req,res){
//    res.send("No deberias estar aqui");
//});

app.listen(3000,function(){
    console.log("Servidor corriendo");
});