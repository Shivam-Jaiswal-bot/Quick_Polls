const mongoose = require('mongoose');
const {Schema} = mongoose;

// Option sub - schema
const optionSchema = new Schema({
    text:{
        type : String,
        requried : true
    },
    votes : {
        type : Number,
        default : 0
    }
});

// Poll schema
const pollSchema = new Schema({
    userId: {
      type: Schema.Types.ObjectId, // Reference to User if you have authentication
      ref: 'User',
      required: false
    },
    question: {
      type: String,
      required: true
    },
    options: [optionSchema], // array of option objects
    createdAt: {
      type: Date,
      default: Date.now
    }
  });
  
  // Export model
  module.exports = mongoose.model('Poll', pollSchema);