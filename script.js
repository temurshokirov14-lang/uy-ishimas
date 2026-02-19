let number = document.getElementById("number");
let plus = document.getElementById("plus");
let number2 = document.getElementById("number2");
let button = document.querySelector(".buttonb");
let red = document.querySelector(".red");

let son1 = prompt("Birinchi sonni kiriting:");
let s1 = Number(son1);

let amalTanlash = prompt(
`Amalni tanlang:
1) /
2) *
3) -
4) +`
);

let znak = "";

if (amalTanlash == "1") {
    znak = "/";
} 
else if (amalTanlash == "2") {
    znak = "*";
} 
else if (amalTanlash == "3") {
    znak = "-";
} 
else if (amalTanlash == "4") {
    znak = "+";
} 
else {
    alert("Noto‘g‘ri tanlov!");
}

let son2 = prompt("Ikkinchi sonni kiriting:");
let s2 = Number(son2);

number.textContent = s1;
plus.textContent = znak;
number2.textContent = s2;

button.addEventListener("click", function () {

    let result;

    if (znak === "+") {
        result = s1 + s2;
    } 
    else if (znak === "-") {
        result = s1 - s2;
    } 
    else if (znak === "*") {
        result = s1 * s2;
    } 
    else if (znak === "/") {
        if (s2 !== 0) {
            result = s1 / s2;
        } else {
            result = "0 ga bo‘lib bo‘lmaydi";
        }
    } 
    else {
        result = "Xato amal";
    }

    red.textContent = result;
});
