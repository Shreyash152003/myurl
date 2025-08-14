import clientPromise from "@/lib/mongodb"
export async function POST(request){
    const body = await request.json()
    const  client = await clientPromise;
    const db = client.db("bitlinks")
    const collection = db.collection("url")

    //check if the short url exists
    const doc = await collection.findOne({shorturl:body.shorturl})
    if(doc){
        return Response.json({success:false,error:true,message:"URL already exists"})
    }

    //check if the short url exists
    const result = await collection.insertOne({
        url: body.url,
        shorturl : body.shorturl
    })
    return Response.json({ success: true,error:false,message:'URL Generated Successfully'})
}


    
// }


//chatgpt below
// import clientPromise from "@/lib/mongodb";

// export async function POST(request) {
//     try {
//         const body = await request.json();
//         const client = await clientPromise;
//         const db = client.db("bitlinks");
//         const collection = db.collection("url");

//         // check if the short url exists
//         const doc = await collection.findOne({ shorturl: body.shorturl });
//         if (doc) {
//             return Response.json({
//                 success: false,
//                 error: true,
//                 message: "URL already exists"
//             });
//         }

//         // insert the new short url
//         await collection.insertOne({
//             url: body.url,
//             shorturl: body.shorturl
//         });

//         return Response.json({
//             success: true,
//             error: false,
//             message: "URL Generated Successfully"
//         });
//     } catch (err) {
//         console.error("Error in POST /api/generate:", err);
//         return Response.json(
//             { success: false, error: true, message: "Internal Server Error" },
//             { status: 500 }
//         );
//     }
// }
