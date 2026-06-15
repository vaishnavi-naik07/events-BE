let { MongoClient, ObjectId } = require("mongodb");
let url = "mongodb://stdmx125vaishnavin_db_user:BEVEWPM5hkST26dx@ac-sbfboa1-shard-00-00.oplo8ws.mongodb.net:27017,ac-sbfboa1-shard-00-01.oplo8ws.mongodb.net:27017,ac-sbfboa1-shard-00-02.oplo8ws.mongodb.net:27017/?ssl=true&replicaSet=atlas-14fj3a-shard-0&authSource=admin&appName=Cluster0";

let addBooking =(obj,res) =>
{   
    let client = new MongoClient(url);
    client.connect()
    let db = client.db("Mern");
    let collec = db.collection("events");
    collec.insertOne(obj)
    .then ((result)=> res.send(result))
    .catch((err)=> res.send(err))
    .finally(()=> client.close());
}

let getAllBooking = (res)=>
{
    let client = new MongoClient(url);
    client.connect()
    let db = client.db("Mern");
    let collec = db.collection("events");

    collec.find().toArray()
    .then ((result)=> res.send(result))
    .catch((err)=> res.send(err))
    .finally(()=> client.close());
}
let updateBooking = (id, data, res)=>
{
    let client = new MongoClient(url); 
    client.connect()
    let db = client.db("Mern");
    let collec = db.collection("events");
    
    collec.updateOne({_id: new ObjectId(id)}, {$set: data})
    .then ((result)=> res.send(result))
    .catch((err)=> res.send(err))
    .finally(()=> client.close());
}

let deleteBooking = (id, res)=>
{
    let client = new MongoClient(url); 
    client.connect()
    let db = client.db("Mern");
    let collec = db.collection("events");

    collec.deleteOne({_id: new ObjectId(id)})
    .then ((result)=> res.send(result))
    .catch((err)=> res.send(err))
    .finally(()=> client.close());
}

module.exports = {addBooking , getAllBooking , updateBooking, deleteBooking};