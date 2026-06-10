function checkStrength(){
const pwd=document.getElementById("password").value;
let strenght= "";

const hasLower = /[a-z]/.test(pwd);
const hasUpper = /[A-Z]/.test(pwd);
const hasNumber = /[0-9]/.test(pwd);
const hasSpecial = /[^A-Za-z0-9]/.test(pwd);

if (pwd.length < 6) {
strenght = "YOUR PASSWORD IS DEPRESSING";
}else if (
pwd.length >= 8 &&
hasLower &&
hasUpper &&
hasNumber &&
hasSpecial
) {
strenght = "UFF GREAT PASSWORD!!!";
}
else{
strenght ="MEHH!! OKAY-OKAY PASSWORD";
}

document.getElementById("result").innerText = strenght;
}
