// Button Values
const btnVals = [
  "AC",
  "+/-",
  "%",
  "÷",
  "7",
  "8",
  "9",
  "×",
  "4",
  "5",
  "6",
  "-",
  "1",
  "2",
  "3",
  "+",
  "0",
  ".",
  "=",
];
const rightSymbols = ["÷", "×", "-", "+", "="];
const topSymbols = ["AC", "+/-", "%"];

//Display
const display = document.getElementById("display");

//A+B, A×B, A-B, A÷B
let A = 0;
let operator = null;
let B = null;

function clearAll() {
  A = null;
  operator = null;
  B = null;
}

for (let i = 0; i < btnVals.length; i++) {
  let val = btnVals[i];
  let btn = document.createElement("button");
  btn.innerText = val;

  //styling button colors
  if (val == "0") {
    btn.style.width = "180px";
    btn.style.gridColumn = "span 2"; //take up 2 columns
  } else if (rightSymbols.includes(val)) {
    btn.style.backgroundColor = "#FF9500";
  } else if (topSymbols.includes(val)) {
    btn.style.backgroundColor = "#D4D4D2";
    btn.style.color = "#1C1C1C";
  }
}
