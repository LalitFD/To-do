import express from "express"
import mongoose from "mongoose";
import router from "./router/list.router.js";
import cors from "cors"
const app = express();


app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static("public"))

mongoose.connect("mongodb+srv://doriyalalit8:DJhS0tDdgDN8dTSs@cluster0.o3qncrg.mongodb.net/ToDoList?retryWrites=true&w=majority").then((result) => {

    app.use("/list", router)

    app.listen(3000, () => {
        console.log("server start ")
    })
}).catch((err) => {
    console.log(err)
})