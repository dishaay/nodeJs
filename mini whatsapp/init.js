const mongoose= require('mongoose')
const Chat= require("./models/chat.js")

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

Chat.insertMany([
  {
  from:"neha",
  to:"priya",
  msg:"hii send me notes bro",
  created_at: new Date()
  },
  {
  from:"disha",
  to:"samhi",
  msg:"hii send me notes ",
  created_at: new Date()
  },
  {
  from:"samhi",
  to:"dishaa",
  msg:"okay bro",
  created_at: new Date()
  }
])