const mongoose = require("mongoose");
const Schema = mongoose.Schema;

var validateEmail = function(email) {
    var re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return re.test(email)
};


const userSchema = new Schema({

    username: {
      type: String,
      unique: true,
      required: [true, "can't be blank"],
      match: [/^[a-zA-Z0-9]+$/, "is invalid"],
    },

    email: {
      type: String,
      lowercase: true,
      unique: true,
      required: [true, "email is required"],
      validate: [validateEmail, 'Please fill a valid email address'],
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address'],
    },

    password: {
      type: String,
      require: true,
    },

    role: {
      enum: ["admin", "user"],
      type: String,
      default: "user"
    },
});



const User = mongoose.model("User", userSchema);
module.exports = User;
