
let familiya = prompt("Familiyangizni kiriting");
let ism = prompt("Ismingizni kiriting");
let yosh = prompt("Yoshingizni kiriting");

let tanlov = prompt("1 - Katta harf, 2 - Kichik harf");

if (tanlov == 1) {
    familiya = familiya.toUpperCase();
    ism = ism.toUpperCase();
} else {
    familiya = familiya.toLowerCase();
    ism = ism.toLowerCase();
}

document.getElementById("familiya").innerHTML = familiya;
document.getElementById("ism").innerHTML = ism;
document.getElementById("yosh").innerHTML = yosh;
