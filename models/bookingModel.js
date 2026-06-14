let { MongoClient, ObjectId, ClientSession, Collection } = require("mongodb");


let url=process.env.MONGO_URL;
let addBooking=(obj,res)=>
{
  
    let client =new MongoClient(url);//connect laptop and moangodb
    client.connect();
    let db=client.db("mern");//checks database ,if not then create one
    let collection=db.collection("event");//checks database ,if not then create one
    collection.insertOne(obj)//insert data into the collections
    .then((result)=>res.send(result))//if booking successful then send data to database
    .catch((err)=>res.send(err))//if there's error then we return response to th backend which return the response to the backend which return the response  to tthe frontend 
    .finally(()=>client.close())//if not closed then any malicious or malware can affect and hack our mangodb atlas

    
}

let getAllBooking=(res)=>
{
    let client =new MongoClient(url);
    client.connect();
    let db=client.db("mern");
    let collection=db.collection("event");
    collection.find().toArray()
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())

}

let updateBooking=(id,data,res)=>
{
    let client =new MongoClient(url);
    client.connect();
    let db=client.db("mern");
    let collection=db.collection("event");
    collection.updateOne({_id:new ObjectId(id)},{$set:data})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())

}

let deleteBooking=(id,res)=>
{
 let client=new MongoClient(url);
 client.connect();
 let db=client.db("mern");
 let collection =db.collection("event");
 collection.deleteOne({_id:new ObjectId(id)})
.then((result)=>res.send(result))
.catch((err)=>res.send(err))
.finally(()=>client.close());
}

module.exports={addBooking,getAllBooking,updateBooking,deleteBooking};
