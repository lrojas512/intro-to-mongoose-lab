const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age:{
type: Number,
        required: true,
        required: true,
        min: 0
    }
},
{
    timestampls: true,
}
);
module.exports = mongoose.model('Customer', customerSchema);