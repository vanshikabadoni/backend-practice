const mongoose=require("mongoose");
const Chat=require("./models/chat.js");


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

Chat.insertMany([{
    from:"ollie",
    to:"oggy",
    msg:"ofcrse apne ghar",
    created_at: new Date()
},{
    from:"bob",
    to:"oggy",
    msg:"dhakitiki dhakitiki",
    created_at: new Date()
},{
    from:"jack",
    to:"oggy",
    msg:"dar mt munna",
    created_at: new Date()
},{
    from:"jack",
    to:"bob",
    msg:"tod dnga fod dngaa",
    created_at: new Date()
},
{
    from:"bob",
    to:"jack    ",
    msg:"dhakitiki dhakitiki",
    created_at: new Date()
},{
    from:"jhaplu",
    to:"paplu",
    msg:"kya ho rha h bidu",
    created_at: new Date()
},{
    from:"deedee",
    to:"jhaplu",
    msg:"bille ka band bajne vala h ",
    created_at: new Date()
},{
    from:"jhaplu",
    to:"oggy",
    msg:"tu toh gya mamu",
    created_at: new Date()
},{
    from:"oggy",
    to:"jhaplu",
    msg:"chle jao gnde cockroacho",
    created_at: new Date()
},{
    from:"paplu",
    to:"deedee",
    msg:"billa to satak gya bidu",
    created_at: new Date()
}
]);