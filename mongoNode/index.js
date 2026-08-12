const express=require("express");
const app=express();
const path=require("path");
const mongoose=require("mongoose");
const Chat=require("./models/chat.js");
const methodOverride=require("method-override");


async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
main()
.then((res)=>{
    console.log("connection established");
})
.catch((err)=>{
    console.log(err);
});


const port=8080;
app.set("view engine","views");
app.set("views",path.join(__dirname,"/views"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static(path.join(__dirname,"/public")));
app.use(methodOverride('_method'));


app.get("/",(req ,res)=>{
    res.send("working");
});

//INDEX ROUTE
app.get("/chats",async (req,res)=>{
  let chats= await Chat.find();
  res.render("index.ejs",{chats});
});

//New route
app.get("/chats/new",(req,res)=>{
 res.render("new.ejs");
});
//Create ROute
app.post("/chats",(req,res)=>{
    let{from,to,msg,date}=req.body;
    let newChat=new Chat({
        to:to,
        msg:msg,
        from:from,
        created_at:new Date()
    });
    newChat.save()
    .then(()=> {
        console.log("chat sentt!!!");
        res.redirect("/chats");
    })
    .catch((err)=>{
        console.log(err);
        res.send("some error!");
    });

});

//Edit route
 app.get("/chats/:id/edit",async(req,res)=>{
        let {id}=req.params;
        let chat= await Chat.findById(id);
        res.render("edit.ejs",{chat});
     
});

//UPdate route
app.put("/chats/:id",async(req,res)=>{
  let {id}=req.params;
  let {msg:newmsg}=req.body;

  let updatedChat=await Chat.findByIdAndUpdate(id,{msg:newmsg},{runValidators:true,new:true}

  );
  console.log(updatedChat);
  res.redirect("/chats");

});

//Delete Route
app.delete("/chats/:id",async(req,res)=>{
  let {id}=req.params;
  await Chat.findByIdAndDelete(id);
  res.redirect("/chats");
});

app.listen(port,()=>{
    console.log("server is listening:");
});