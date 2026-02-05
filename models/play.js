const mongoose = require("mongoose");

const playSchema = new mongoose.Schema({
    name: { type: String , required: [true], minlength:2, maxlength:90 },
    format: {enum:['play','musical','concert','opera','revue','other'] ,type: String, required: [true]} ,
    year: {type: Number , required: [true], min:2, max:2026 } , 
    rating: {type: Number , required: [true], min:1, max: 5},
    cast: {type: [String] , required: [true]},
    creators: [{
        creatorRole:{enum:['writer','director','composer'], type: String, required: [true]},
        creatorName:{type: String, required: [true], minlength:2, maxlength:30}
    }]
}, { timestamps: true });

const Play = mongoose.model('Play', playSchema);
//export this schema
module.exports = Play;
