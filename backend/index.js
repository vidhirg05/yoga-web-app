const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();
const stripe=require("stripe")(process.env.PAYMENT_SECRET);
const jwt=require("jsonwebtoken")
const port = 3000;


//middleware
app.use(cors());
app.use(express.json());



// verify token
const verifyJWT=(req,res,next)=>{
  const authorization=req.headers.authorization;
  if(!authorization){
    return res.status(401).send({message:'Invalid authorization'})
  }

  const token = authorization?.split(' ')[1];
  jwt.verify(token,process.env.ASSESS_SECRET,(err,decoded)=>{
    if(err){
      return res.status(403).send({message:'Forbidden access'})
    }
    req.decoded=decoded;
    next();
  })
}

//mongodb connection
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@yogawebapp.fgm2rti.mongodb.net/?retryWrites=true&w=majority&appName=yogawebapp`;

//create mongoclient with a mongoClientOptions object to set the stable API vaersion
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    const database = client.db("yoga-web-app");
    const userCollection = database.collection("users");
    const classesCollection = database.collection("classes");
    const cartCollection = database.collection("cart");
    const paymentCollection = database.collection("payments");
    const enrolledColection = database.collection("enrolled");
    const appliedColection = database.collection("applied");



    //ROUTES - USER COLLECTION
    //set token
    app.post("/api/set-token", async(req,res)=>{
      const user = req.body;
      const token=jwt.sign(user,process.env.ASSESS_SECRET,{
        expiresIn:'24h'
      });
      res.send({token});
    });

    //middleware for admin and instructor
    const verifyAdmin=async(req,res,next)=>{
      const email=req.decoded.email;
      const query={email:email};
      const user = await userCollection.findOne(query);
      if(user.role == 'admin'){
        next();
      }else{
        return res.status(401).send({message:'Forbidden access'})
      }
    }

    const verifyInstructor=async(req,res,next)=>{
      const email=req.decoded.email;
      const query={email:email};
      const user = await userCollection.findOne(query);
      if(user.role == 'instructor'){
        next();
      }else{
        return res.status(401).send({message:'Unauthorized access'})
      }
    }


    //add new user
    app.post('/new-user',async (req, res) => {
      const newUser=req.body;
      const result=await userCollection.insertOne(newUser);
      res.send(result);
    });

    //fetch users
    app.get('/user',async (req, res) => {
      const result= await userCollection.find({}).toArray();
      res.send(result);
    });

    //fetch user by id
    app.get('/user/id/:id',async (req, res) => {
      const id= req.params.id;
      const query={_id:new ObjectId(id)};
      const result=await userCollection.findOne(query);
      res.send(result);
    });

    //fetch user by email
    app.get('/user/email/:email',verifyJWT,async (req, res) => {
      const email= req.params.email;
      const query={email:email};
      const result=await userCollection.findOne(query);
      res.send(result);
    });

    //delete user by id
    app.delete('/delete-user/:id',verifyJWT,verifyAdmin,async(req,res)=>{
      const id= req.params.id;
      const query={_id:new ObjectId(id)};
      const result=await userCollection.deleteOne(query);
      res.send(result);
    });

    //update user by id
    app.put('/update-user/:id',verifyJWT,verifyAdmin,async(req,res)=>{
      const id=req.params.id;
      const updatedUser=req.body;
      const filter={_id:new ObjectId(id)};
      const options={upsert:true};
      const updateDoc={
        $set:{
           name:updatedUser.name,
           email:updatedUser.email,
           role:updatedUser.role,
           address:updatedUser.address,
           about:updatedUser.about,
           phoneUrl:updatedUser.phoneUrl,
           skills:updatedUser.skills ? updatedUser.skills:null,
        }
      }
      const result=await userCollection.updateOne(filter,updateDoc,options);
      res.send(result);
    });







    // ROUTES - CLASSES COLLECTION
    //add new class
    app.post('/new-class', verifyJWT,verifyInstructor,async (req, res) => {
      const newClass = req.body;
      const result = await classesCollection.insertOne(newClass);
      res.send(result);
    });

    //fetch all classes
    app.get('/classes',async (req, res) => {
      const query = { status: 'approved' };
      const result = await classesCollection.find().toArray();
      res.send(result);
    });

    app.get('/', (req, res) => {
      res.send('Hello World!');
    });

    //get classes by instructor emailaddress
    app.get('/classes/:email',verifyJWT,verifyInstructor,async(req,res)=>{
      const email=req.params.email;
      const query={instructorEmail:email};
      const result=await classesCollection.find(query).toArray();
      res.send(result);
    })

    //manage classes
    app.get('/classes-manage',async(req,res)=>{
      const result=await classesCollection.find().toArray();
      res.send(result);
    })

    //update classes status and reason
    app.patch('/change-status/:id',verifyJWT,verifyAdmin,async(req,res)=>{
      const id=req.params.id;
      const status=req.body.status;
      const reason=req.body.reason;
      const filter={_id:new ObjectId(id)};
      const options={upsert:true};
      const updateDoc={
        $set:{
            status: status,
            reason: reason,
        },
      };
      const result=await classesCollection.updateOne(filter,updateDoc,options);
      res.send(result);
    })
    
    //get approved classes
    app.get('/approved-classes',async(req,res)=>{
      const query={status:'approved'};
      const result=await classesCollection.find(query).toArray();
      res.send(result);
    })

    //get single class details
    app.get('/class/:id',async(req,res)=>{
      const id=req.params.id;
      const query={_id:new ObjectId(id)};
      const result=await classesCollection.findOne(query);
      res.send(result);
    })

    //update class details (all data)
    app.put('/update-class/:id',verifyJWT,verifyInstructor, async(req,res)=>{
      const id=req.params.id;
      const updateClass=req.body;
      const filter={_id:new ObjectId(id)};
      const options={upsert:true};
      const updateDoc={
        $set:{
          name:updateClass.name,
          description:updateClass.description,
          price:updateClass.price,
          availableSeats:parseInt(updateClass.availableSeats),
          videoLink:updateClass.videoLink,
          status:'pending',
        }
      };
      const result=await classesCollection.updateOne(filter,updateDoc,options);
      res.send(result);
    })




     //ROUTES - CART COLLECTION
     app.post('/add-to-cart',verifyJWT,async(req,res)=>{
      const newCartItem=req.body;
      const result=await cartCollection.insertOne(newCartItem);
      res.send(result);
    })

    //get Cart items by id
    /*app.get('/cart-item/:id',verifyJWT,async(req,res)=>{
      const id=req.params.id;
      const email=req.query.email;
      const query={
        classId:id,
        userMail:email
      };
      const projection={classId:1};
      const result=await cartCollection.findOne(query,{projection:projection});
      res.send(result);
    });*/

     // make sure this is at the top

// cart info by user email
app.get('/cart-item/:email', verifyJWT, async (req, res) => {
  const email = req.params.email;
  const cartItems = await cartCollection.find({ userMail: email }).toArray();

  const classIds = cartItems.map(item => new ObjectId(item.classId)); // ✅ Convert to ObjectId
  const classDocs = await classesCollection.find({ _id: { $in: classIds } }).toArray();

  const result = cartItems.map(cartItem => {
    const classInfo = classDocs.find(cls => cls._id.toString() === cartItem.classId);
    return {
      ...cartItem,
      classInfo
    };
  });

  res.send(result);
});


    //delete cart item
    app.delete('/delete-cart-item/:id',verifyJWT,async(req,res)=>{
      const id=req.params.id;
      const query={ _id: new ObjectId(id) }; // match _id instead of classId
      const result=await cartCollection.deleteOne(query);
      res.send(result);
    });




    //ROUTES - PAYMENT COLLECTION
    app.post('/create-payment-intent',async(req,res)=>{
      const{price}=req.body;
      const amount=parseInt(price)*100;
      const paymentIntent=await stripe.paymentIntents.create({
        amount:amount,
        currency:"usd",
        payment_method_types:["card"],
      });
      res.send({
        clientSecret:paymentIntent.client_secret,
      });
    })

    //post payment info to db
    app.post('/payment-info',verifyJWT,async(req,res)=>{
      const paymentInfo=req.body;
      const classesId=paymentInfo.classesId;
      const userEmail=paymentInfo.userEmail;
      const singleClassId=req.query.classId;
        let query;
        if(singleClassId){
          query={classId:singleClassId,userMail:userEmail};
        }else{
          query={classId:{$in:classesId}};
        }
        const classesQuery={_id : {$in:classesId.map(id=>new ObjectId(id))}};
        const newEnrolledData={
          userEmail:userEmail,
          classId:singleClassId.map(id=>new ObjectId(id)),
          transactionId:paymentInfo.transactionId
        };
        const updatedDoc={
          $set:{
            totalEnrolled:classes.reduce((total,current)=> total + current.totalEnrolled , 0) + 1 || 0,
            availableSeats:classes.reduce((total,current) => total + current.availableSeats, 0) - 1 || 0
          }
        };
        const updatedResult=await classesCollection.updateMany(classesQuery, updatedDoc, {upsert:true});
        const enrolledResult=await enrolledColection.insertOne(newEnrolledData);
        const deletedResult=await cartCollection.deleteMany(query);
        const paymentResult=await paymentCollection.insertOne(paymentInfo);
        res.send({paymentResult,deletedResult,enrolledResult,updatedResult})
    });

    //payment history
    app.get("/payment-history/:email",async(req,res) =>{
      const email=req.params.email;
      const query={userEmail:email};
      const result=await paymentCollection.find(query).sort({date:-1}).toArray();
      res.send(result);
    });

    //payment history length
    app.get("/payment-history-length/:email",async(req,res) =>{
      const email=req.params.email;
      const query={userEmail:email};
      const total=await paymentCollection.countDocuments(query);
      res.send({total});
    });



    //ROUTES - ENROLLMENT COLLECTION
    app.get("/popular_classes",async(req,res)=>{
      const result=await classesCollection.find().sort({totalEnrolled:-1}).limit(6).toArray();
      res.send(result);
    });

    app.get('/popular-instructors',async(req,res)=>{
      const pipeline=[
        {
          $group:{
            _id:"$instructorEmail",
            totalEnrolled:{$sum:"$totalEnrolled"}
          }
        },
        {
          $lookup:{
            from:"users",
            localField:"_id",
            foreignField:"email",
            as:"instructor"
          }
        },
        {
          $project:{
            _id: 0,
            instructor:{
              $arrayElemAt:["$instructor", 0]
            },
            totalEnrolled: 1
          }
        },
        {
          $sort:{
            totalEnrolled: -1
          }
        },
        {
          $limit:6
        }
      ];
      const result=await classesCollection.aggregate(pipeline).toArray();
      res.send(result);
    });

    //admin status
    app.get('/admin-status',verifyJWT,verifyAdmin,async(req,res)=>{
      const approvedClasses=((await classesCollection.find({status:'approved'})).toArray()).length;
      const pendingClasses=((await classesCollection.find({status:'pending'})).toArray()).length;
      const instructors=(await (await userCollection.find({role:'instructor'})).toArray()).length;
      const totalClasses=(await classesCollection.find().toArray()).length;
      const totalEnrolled=(await enrolledColection.find().toArray()).length;

      const result={
        approvedClasses,
        pendingClasses,
        instructors,
        totalClasses,
        totalEnrolled
      }
      res.send(result);
    });

    //get all instructor
    app.get('/instructors',async (req,res)=>{
      const result=await userCollection.find({role:'instructor'}).toArray();
      res.send(result);
    });

    app.get('/enrolled-classes/:email',verifyJWT,async(req,res)=>{
      const email=req.params.email;
      const query={userEmail:email};
      const pipeline=[
        {
          $match:query
        },
        {
          $lookup:{
            from:"classes",
            localField:"classesId",
            foreignField:"_id",
            as:"classes"
          }
        },{
          $unwind:"$classes"
        },
        {
          $lookup:{
            from:"users",
            localField:"classes.instructorEmail",
            foreignField:"email",
            as:"instructor"
          }
        },{
          $project:{
            _id:0,
            instructor:{
              $arrayElemAt:["$instructor", 0]
            },
            classes:1
          }
        }
      ];

      const result=await enrolledColection.aggregate(pipeline).toArray();
      res.send(result);
    });

    //applied for instructors
    app.post('/ass-instructor',async(req,res)=>{
      const data=req.body;
      const result=await appliedColection.insertOne(data);
      res.send(result);
    });

    app.get('/applied-instructors/:email',async(req,res)=>{
      const email=req.params.email;
      const result= await appliedColection.findOne({email});
      res.send(result);
    });
















































    // Confirm MongoDB connection
    await client.db("admin").command({ ping: 1 });
    console.log("Connected to MongoDB!");

    // Start server ONLY after DB is connected and routes are set
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });

  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}

run().catch(console.dir);
