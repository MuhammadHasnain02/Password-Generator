// Elements
let password = document.getElementById("password")
let gnrtPasswBtn = document.getElementById("gnrtPasswBtn")

let rangeInp = document.getElementById("rangeInp")
let lengVal = document.getElementById("lengVal")

let incldNum = document.getElementById("incldNum")
let incldSym = document.getElementById("incldSym")
let copyBtn = document.getElementById("copyBtn")

// Generate Password
function generatePassword(length , useNum , useSym) {

    // base characters (letters only)
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

    // add numbers if selected
    if (incldNum.checked) {
        chars += "0123456789";
    };

    // add symbols if selected
    if (incldSym.checked) {
       chars += "!@#$%^&*";
    };

    let password = ""
    
    for (let i = 0; i < length; i++) {
        let randmIndx = Math.floor(Math.random() * chars.length)
        password += chars[randmIndx]
    }

    return password
}

// Password Length
rangeInp.addEventListener("input" , () => {
    lengVal.textContent = rangeInp.value
})

gnrtPasswBtn.addEventListener("click" , () => {
    let length = parseInt(rangeInp.value , 10)
    let useNumbers = incldNum.checked;
    let useSymbols = incldSym.checked;

    password.textContent = generatePassword(length , useNumbers , useSymbols)
})

// Copy Password
copyBtn.addEventListener("click" , () => {

    if (password.textContent && password.textContent != "Password") {
        navigator.clipboard.writeText(password.textContent)
        copyBtn.textContent = "Copied"
        setTimeout(()=> copyBtn.textContent = 'Copy', 1000);
    }
    else {
        copyBtn.textContent = "Failed"
        setTimeout(()=> copyBtn.textContent = 'Copy', 1000);
    }

})