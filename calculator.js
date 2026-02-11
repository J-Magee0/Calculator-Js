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

  //proccess button clicks
  btn.addEventListener("click", function () {
    if (rightSymbols.includes(val)) {
      if (val == "=") {
        if (A != null) {
          B = display.value;
          let numA = Number(A);
          let numB = Number(B);

          if (operator == "÷") {
            display.value = numA / numB;
          } else if (operator == "×") {
            display.value = numA * numB;
          } else if (operator == "-") {
            display.value = numA - numB;
          } else if (operator == "+") {
            display.value = numA + numB;
          }
          clearAll();
        }
      } else {
        operator = val; //- + x ÷
        A = display.value;
        display.value = "";
      }
    } else if (topSymbols.includes(val)) {
      //AC +/- %
      if (val == "AC") {
        clearAll();
        display.value = "";
      } else if (val == "+/-") {
        if (display.value != "" && display.value != "0") {
          if (display.value[0] == "-") {
            //remove -
            display.value = display.value.slice(1);
          } else {
            //add -
            display.value = "-" + display.value;
          }
        }
      } else if (val == "%") {
        display.value = Number(display.value) / 100;
      }
    } else {
      //digits or .
      if (val == ".") {
        //don't add multiple decimal places
        if (display.value != "" && !display.value.includes(val)) {
          display.value += val;
        }
      }
      //not a dor, number instead
      else if (display.value == "0") {
        display.value = val;
      } else {
        display.value += val;
      }
    }
  });

  //add button to calculator
  document.getElementById("buttons").appendChild(btn);
}
