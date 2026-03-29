const mongoose = require('mongoose');


function connectDB() {
try {
    mongoose.connect(process.env.MONGO_URI)

    console.log('Connected to MongoDB');
    
} catch (error) {
    console.error('Error connecting to MongoDB:', error);  
}
 
}

module.exports =  connectDB ;