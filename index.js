const express = require('express')
const app = express()
const cors = require ('cors');
const { MongoClient } = require('mongodb');
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uri = "mongodb://simpleCrudUser:MC7Zw61igwx41bXo@ac-gvburne-shard-00-00.r2vkn1a.mongodb.net:27017,ac-gvburne-shard-00-01.r2vkn1a.mongodb.net:27017,ac-gvburne-shard-00-02.r2vkn1a.mongodb.net:27017/?ssl=true&replicaSet=atlas-umwtiy-shard-0&authSource=admin&appName=Cluster0";

const client = new MongoClient(uri);

const run = async()=> {
  try {
    
    await client.connect();
    const database = client.db("simpleCrud");
     const userCollection = database.collection("users");

     //data load in database
     app.get('/users',async(req,res)=>{
      const cursor = userCollection.find();
      const result = await cursor.toArray();
      res.send(result);
     });
    console.log("You successfully connected to MongoDB!");
  } 
  catch(error){
    console.log(error);
  }
}
run().catch(console.dir);
//simpleCrudUser
//s4ruYPw4HcL3kbM5
// mongodb+srv://simpleCrudUser:simpleCrudUser@cluster0.r2vkn1a.mongodb.net/?appName=Cluster0
app.get('/',(req,res)=>{
   res.send('simple crud server is running') 
})

app.get('/users/:id',(req,res)=>{
  const id =req.params.id;
  res.send('get user by id');
})
app.listen(port,()=>{
    console.log(`simple crud server is running on port ${port}`);
})