
function encryptMessage() {
    let message = document.getElementById("message").value;
    let shift = parseInt(document.getElementById("shift").value);
    let result = "";

    if (isNaN(shift) || shift < 0 || shift > 25) {
        alert("Enter shift value between 0 and 25");
        return;
    }

    for (let letter of message) {
        if (letter >= "A" && letter <= "Z") {
            let code = (letter.charCodeAt(0) - 65 + shift) % 26;
            result += String.fromCharCode(code + 65);
        } 
        else if (letter >= "a" && letter <= "z") {
            let code = (letter.charCodeAt(0) - 97 + shift) % 26;
            result += String.fromCharCode(code + 97);
        } 
        else {
            result += letter;
        }
    }

    document.getElementById("result").innerText = result;
}

function decryptMessage() {
    let message = document.getElementById("message").value;
    let shift = parseInt(document.getElementById("shift").value);
    let result = "";

    if (isNaN(shift) || shift < 0 || shift > 25) {
        alert("Enter shift value between 0 and 25");
        return;
    }

    for (let letter of message) {
        if (letter >= "A" && letter <= "Z") {
            let code = (letter.charCodeAt(0) - 65 - shift + 26) % 26;
            result += String.fromCharCode(code + 65);
        } 
        else if (letter >= "a" && letter <= "z") {
            let code = (letter.charCodeAt(0) - 97 - shift + 26) % 26;
            result += String.fromCharCode(code + 97);
        } 
        else {
            result += letter;
        }
    }

    document.getElementById("result").innerText = result;
}
