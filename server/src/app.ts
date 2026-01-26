import express, { Request, Response,  } from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()
app.use(express.json())
app.use(cors)
app.use(cookieParser())

app.use("/api/v1") // to do => add to route here

app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message:"Apollo Portfolio server is walking..."
    })
})

export default app