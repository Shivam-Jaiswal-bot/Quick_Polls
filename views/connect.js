// views/connect.js
const mongoose = require("mongoose");

function connectToMongoDb(uri) {
  return mongoose.connect(uri, {
    
  });
}

module.exports = { connectToMongoDb };
