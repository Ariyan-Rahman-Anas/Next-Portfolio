import { Server } from "http"

let server: Server

const startServer = async () => {
    try {

    } catch (error) {
        console.log(`Server connecting error: ${error}`)
        process.exit(1)
    }
}


// Handle graceful shutdown
process.on("SIGTERM", () => {
    console.log("SIGTERM received, shutting down gracefully")
    server.close(() => {
        mongoose.connection.close()
        console.log("Process terminated")
    })
})

startServer()