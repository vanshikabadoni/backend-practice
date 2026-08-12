const express=require("express");
const app=express();
const port=8080;
const path=require("path");
const methodOverride=require("method-override");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride('_method'));
const { faker } = require('@faker-js/faker');
const mysql=require('mysql2');


const connection= mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'node',
    password: 'mangoshake@218'
});

let getRandomUser=()=> {
  return [
     faker.string.uuid(),
     faker.internet.userName(),
     faker.internet.email(),
    faker.internet.password(),
  ];
};

//INSERTING NEW DATA
// let q="INSERT INTO user VALUES ?";
// let data=[];
// for(let i =1;i<=100;i++){
//     data.push(getRandomUser());
// };


//HOME ROUTEE
app.get("/",(req,res)=>{
    let q=`SELECT COUNT(*) FROM user`;
    try {
        connection.query(q,(err,result)=>{
            if(err) throw err;
            let count=result[0]["COUNT(*)"];
            res.render("home.ejs",{count});
        });
    }catch(err){
        console.log(err);
        res.send("some error in db");
    }

});

//GET ALL USERS ROUTE
app.get("/user",(req,res)=>{
    let q= `SELECT * FROM user`;
    try{
        connection.query(q,(err,result)=>{
            if (err) throw err;
            // console.log(result);
            res.render("user.ejs",{result});
        });
    }catch(err){
        res.send("there is a error");
    }

});

//edit route-edit ka form
//user/id/edit
app.get("/user/:id/edit",(req,res)=>{
    let {id}=req.params;
    let q=`SELECT *  from user where ID= "${id}"`;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            console.log(result);
            let user=result[0];
            res.render("edit.ejs",{user});
        })
    }catch(err){
      res.send("there is errorr");
    }
});

//UPDATE ROUTE-database me changes
app.patch("/user/:id",(req,res)=>{
 let {id}=req.params;
 let {password:formpass,email:nemail}=req.body;
let  q=`SELECT * FROM user WHERE id="${id}"`;
 try{
    connection.query(q,(err,result)=>{
        if(err) throw err;
        let user=result[0];
    //check ki password shi h
    if(formpass!=user.password){
        res.send("WRONG PASSWORDD");
    }else{
    //vrna update kro
    let q2=`UPDATE user SET email= "${nemail}" where id="${id}"`;
    try{
    connection.query(q2,(err,result)=>{
     if (err) throw err;
     res.redirect("/user");
    });
    }catch(err){
        console.log(err);
        res.send("not update in db: some error")
    }
}
    });
 }catch(err){
    res.send("there is some error");
 }
 });


 //new user-POST REQ
 app.get("/user/new",(req,res)=>{
    res.render("insert.ejs");
 });
//POST REQ _MAKING DATABASE CHANGES
app.post("/user",(req,res)=>{
 let {username,email,password}=req.body;
 let id= faker.string.uuid();;
 let q=`INSERT INTO user VALUES ("${id}","${username}","${email}","${password}")`;

 try{
    connection.query(q,(err,result)=>{
        if(err) throw err;
        res.redirect("/user");
    });
 }catch(err){
    res.send("cant add! some error");
    console.log(err);
 }
});



//delete route-REMOVE
app.get("/user/:id",(req,res)=>{
    let {id}=req.params;
    res.render("delete.ejs",{id});
});
//databse me dlt krnaa
app.delete("/user/:id",(req,res)=>{
    let{id}=req.params;
    let{password:formpass}=req.body;
    q=`SELECT * FROM user WHERE id="${id}"`;
    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            let user=result[0];

            //password check
            if(formpass!=user.password){
                res.send("enter correct password");
            }else{
            //shi h to remove krenge 
            q1=`DELETE FROM user WHERE id ="${id}"`;
            try{
            connection.query(q1,(err,result)=>{
            if(err) throw err;
            res.redirect("/");
            });
            }catch(err){
                console.log(err);
                res.send("some error, cant dlt ");
            }}
        });
    }catch(err){
        res.send("cant fetcch your data");
        console.log(err);
    }
    
});


app.listen(port,()=>{
    console.log("server is listening");
});