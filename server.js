import express from "express"
import cors from "cors"

// app config
const app = express()
const port = 4000

// middle ware
app.use(express.json())
app.use(cors())

app.get("/", (req,res)=>{ //get method -> http method from whuch we request data fron the user
    res.send("API Working")
})


app.listen(port,()=>{ //run express server we use this 
    console.log(`server started on http://localhost:${port}`)

})
// 
