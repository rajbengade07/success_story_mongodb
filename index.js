const express=require("express");
const cors=require("cors");
const {MongoClient} =require("mongodb");

const app=express();
app.use(cors());
app.use(express.json());

app.post("/save",(req,res)=>{
    const url="mongodb+srv://rajbengade_db_user:8A3qVGu21EM4XI2v@success-story.aiitbuf.mongodb.net/?retryWrites=true&w=majority&appName=success-story";
    const client=new MongoClient(url);
    const db=client.db("success_story_app");
    const collection=db.collection("student");
    const doc={"name":req.body.name,"company":req.body.company,"salary":req.body.salary};
    collection.insertOne(doc)
    .then(result=>res.send(result))
    .catch(error=>res.send(error));
});
app.listen(9000,()=>{console.log("ready to load @ 9000");});