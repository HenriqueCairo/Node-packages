import bycrypt from "bcrypt"

const password = "1234"
const hash = await bycrypt.hash(password,10)

console.log("has:", hash);