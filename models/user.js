const { Schema, model} = require('mongoose');
const bcrypt = require('bcrypt');
const { CreateTokenForUser } = require("../services/auth");


const UserSchema = new Schema({
    fullname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
      type: String,
      required: true,
    },
    profileImageURL: {
      type: String,
      default: "/uploads/images/default.webp",
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },

},{
    timestamps:true
});


UserSchema.pre("save", async function () {
  const user = this;

  if (!user.isModified("password")) return;

  const hashedPassword = await bcrypt.hash(user.password, 10);
  user.password = hashedPassword;
});

UserSchema.static("MatchPasswordAndGenerateToken", async function (email, password) {
  const user = await this.findOne({ email });
  if (!user) throw new Error("User not found!");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Incorrect Password!");

  const token = CreateTokenForUser(user);
  return token;
});


const USER = model('user',UserSchema);
module.exports = USER;