const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const hashing = async (password) => {
    return await bcrypt.hash(password, 9)
}
const SECRET = "secret"

const generate = () => {
    const payload = {
        id: "123343",
        role: "user"
    }
    return jwt.sign(payload, SECRET, { expiresIn: "1h" })
}

const run = async () => {
    const password = await hashing("admin12")
    console.log(password);
    console.log(generate());

    console.log("------------------------");

    const decode = jwt.verify(generate(), SECRET)

    console.log("decode ", decode);



}



run()

// $2b$09$C3k.wKOR0OqeB1LN3Du.5.PFrAY3maRtqAexPEX58rDGKrMa0ujY6

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMzM0MyIsInJvbGUiOiJ1c2V
// yIiwiaWF0IjoxNzc3NDc4NTMyLCJleHAiOj
// E3Nzc0ODIxMzJ9.KKpjVtJHv8j58F0OVAgIPJWfHrHcB3l0gtUrFZIws3c