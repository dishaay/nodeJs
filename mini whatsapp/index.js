const express= require('express')
const app= express()
const mongoose= require("mongoose")
const path= require("path");
const Chat= require("./models/chat.js")
const methodOverride= require("method-override")
app.use(methodOverride("_method"));

app.set("views",path.join(__dirname,"views"))
app.set("view engine","ejs")
app.use(express.static(path.join(__dirname,"public")))
app.use(express.urlencoded({extended:true}))

app.get('/',(req,res)=>{
  res.send("route is working")
})

main()
.then((res)=>{
  console.log("connection is successful")
})
.catch((err)=>{
  console.log(err)
})

async function main(){
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

// INDEX ROUTE.
app.get("/chats",async(req,res)=>{
  let chats= await Chat.find() // will show all the collections.
  // console.log(chats)
  res.render("index.ejs",{chats})
})

app.get("/chats/new",(req,res)=>{
  res.render("new.ejs")
})

//create route. 

app.post("/chats",(req,res)=>{
  let {from,to,msg}= req.body; //data parse hoga. 
  let newChat = new Chat({
    from: from, 
    to:to,
    msg:msg,
    created_at:new Date()
  })//naya chat create hoga yaha mera
  newChat.save().then((res)=>{
    console.log("chat was saved")
  }).catch((err)=>{
    console.log(err);
  })
  console.log(newChat)
  res.redirect("/chats")
})

//edit route. 

app.get("/chats/:id/edit",async (req,res)=>{
 let {id}=req.params;
 let chat= await Chat.findById(id); //id dhundo. 
  res.render("edit.ejs", {chat})
})

//update route: 

app.put("/chats/:id",async (req,res)=>{
  let {id}= req.params; 
  let {msg: newMsg}= req.body;
  console.log(newMsg)
  //id se document ko dhundo and usko update karo fir

  let updatedChat= await Chat.findByIdAndUpdate(id,{msg: newMsg},{runValidators:true, new:true })

  console.log(updatedChat);
  res.redirect("/chats")
})

//destroy route 

app.delete("/chats/:id", async(req,res)=>{
  let {id}=req.params; 
  let deleteChat=await Chat.findByIdAndDelete(id);
  res.redirect("/chats");
})


// let chat1= new Chat({
//   from:"neha",
//   to:"priya",
//   msg:"hii send me notes bro",
//   created_at: new Date()
// })

// chat1.save().then((res)=>{console.log(res)})

app.listen(8080,()=>{
  console.log("server is listening")
})