const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

function generatePassword() {
  let pass1 = "";
  let pass2 = "";

  for (let i = 0; i < 15; i++) {
    pass1 += characters[Math.floor(Math.random() * characters.length)];
    pass2 += characters[Math.floor(Math.random() * characters.length)];
  }

  // ✅ use .value for inputs
  document.getElementById("password1").value = pass1;
  document.getElementById("password2").value = pass2;
}

// copy functionality for inputs
document.getElementById("password1").addEventListener("click", function() {
  navigator.clipboard.writeText(this.value);
  alert("Password copied: " + this.value);
});

document.getElementById("password2").addEventListener("click", function() {
  navigator.clipboard.writeText(this.value);
  alert("Password copied: " + this.value);
});