const { faker } = require('@faker-js/faker');
const mysql=require ('mysql2');
const express =require("express");
const app=express();
const path=require("path");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
const connection =mysql.createConnection({
  host:'localhost',
  user:'root',
  database:'delta_app',
  password:'placed@123',
  port: 3307
});
// let q="SHOW TABLES";

// Inserting new data
let q= "INSERT INTO user (id,username,email,password)VALUES ?" ;
let users=[["123b","123_newUSERb","abc@gmail.comb","abcb"],["123c","123_newUSERc","abc@gmail.comc","abcc"]];

let getRandomUser=()=> {
    return [
    faker.string.uuid(),
  faker.internet.username(),
faker.internet.email(),

   faker.internet.password(),

    ];
}


app.get("/", (req,res)=>{
  let q=`select count(*) from user`;
  try{
  connection.query(q,(err,result)=>{
  if(err) throw err;
  let count =result[0]["count(*)"];
  res.render("home.ejs",{count});
  // console.log(result.length);
  //   console.log(result[0]);
  //   console.log(result[1]);
});

}catch(err){
  console.log(err);
  res.send("Some error in database");
}
  // res.send("Welcome to home page..");
});


app.listen("8080",()=>{
  console.log("Server is listening to  port 8080");
});



// connection.end();

// console.log(getRandomUser());