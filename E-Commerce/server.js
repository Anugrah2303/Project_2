import express from 'express';
import ConnectDB from "./src/config/ConnectDB.js";
import router from './src/routers/index.route.js';
import cors from 'cors'

// constants
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use('/Image', express.static('public/Image'));


// router
app.use('/api', router)


app.listen(3000, () => {
    console.log('server is running...');
    
    // connect Database 
    ConnectDB();
});

/*

admin => eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OWQ4OGY4ZWZjODUxMTQ0MDRkNTRhYzYiLCJpYXQiOjE3NzU4MDAyNjZ9.NwLx_-ZjkmWP6R7bHgz78lzT0b2O0McwTN8lUANmDAc

user => eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OWQ4OGY2Y2ZjODUxMTQ0MDRkNTRhYzUiLCJpYXQiOjE3NzU4MDAyMjN9.OqN84UINBdv8LGzoKvvT-w44sFzVKg6wzbufwnEUMMY

*/ 