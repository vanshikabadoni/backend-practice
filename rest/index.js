const express=require("express");
const app=express();
const port=8080;
const path =require("path");
const { v4: uuidv4 } =require("uuid");
const methodOverride=require("method-override");

//post req parse krle data
app.use(express.urlencoded({extended:true}));
app.use(express.json());
//method override
app.use(methodOverride('_method'));


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"/public")));


let posts=[
    { id:uuidv4(),
        username:"vanshika",
        content:"being cow in mountains"
    },
    {   id:uuidv4(),
        username:"vanshu",
        content:"just chill chilll"
    },
    { id:uuidv4(),
        username:"vaibhav",
        content:"paisa hi paisaa"
    },
];


app.listen(port,()=>{
    console.log(`listening to port ${port}`);
});

//GET/posts
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
});


//POST/posts
     //1st: form me data lo nai post ka ::GET-retrieve form
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

     //2nd: add the new post :: POST-submit click hone pr submit new data
  app.post("/posts",(req,res)=>{
  let{username,content}=req.body;
  let id=uuidv4();
  posts.push({id,username,content});
  res.redirect("/posts");
  
  });

  
//GET//posts/:id
  app.get("/posts/:id",(req,res)=>{
   let {id}=req.params;
   let post=posts.find((p) => id ===p.id);
   if(post){
   res.render("show.ejs",{post});}
   else{
    res.render("error.ejs");
   }
  });


//Patch
app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let  newContent=req.body.content;
   
    let post=posts.find((p)=> id===p.id);
    post.content=newContent;
    console.log(post);
    res.redirect("/posts");
 
});

app.get("/posts/:id/edit",(req,res)=>{
let {id}=req.params;
let post=posts.find((p)=> id===p.id);
res.render("edit.ejs",{ post });
});

//DELETEE
app.delete("/posts/:id",(req,res)=>{
 let {id}=req.params;
//  let post=posts.find((p)=> id ===p.id);
posts=posts.filter((p)=> id!== p.id);
res.redirect("/posts");
//  res.send("post deleted");
});