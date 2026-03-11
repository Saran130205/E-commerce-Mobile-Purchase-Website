const mysql=require("mysql2");

const db=mysql.createConnection({
host:"localhost",
user:"root",
password:"SARAN1302",
database:"e_commerce_mobile_purchase_website"
});

db.connect(err=>{
if(err){
console.log("Database connection failed");
}else{
console.log("Database Connected Successfully");
}
});

module.exports=db;