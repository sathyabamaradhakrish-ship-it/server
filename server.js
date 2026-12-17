const app = require("./app");
const mongoose=require('mongoose');
const { MONGODB_URL, PORT, HOST } = require("./utils/config");
const { error } = require("node:console");
mongoose.connect(MONGODB_URL)
.then(()=>{
    console.log('connect to database');
    app.listen(PORT,HOST,()=>{
        console.log(`server is running at http://localhost:${PORT}`);
    })

})
.catch((error) => {
    console.log("Full error:", error);
});
    