function generatePassword() {
    let length = document.getElementById("length").value;

    let upper = document.getElementById("upper").checked;
    let lower = document.getElementById("lower").checked;
    let number = document.getElementById("number").checked;
    let special = document.getElementById("special").checked;

    let characters = "";

    if (upper) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lower) characters += "abcdefghijklmnopqrstuvwxyz";
    if (number) characters += "0123456789";
    if (special) characters += "!@#$%^&*";

    let password = "";

    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    document.getElementById("result").value = password;
}
