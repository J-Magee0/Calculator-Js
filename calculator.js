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
          B = display.val;
          let numA = Number(A);
          let numB = Number(B);

          if (operator == "÷") {
            display.val = numA / numB;
          } else if (operator == "×") {
            display.val = numA * numB;
          } else if (operator == "-") {
            display.val = numA - numB;
          } else if (operator == "+") {
            display.val = numA + numB;
          }
          clearAll();
        }
      } else {
        operator = val; //- + x ÷
        A = display.val;
        display.val = "";
      }
    } else if (topSymbols.includes(val)) {
      //AC +/- %
      if (val == "AC") {
        clearAll();
        display.val = "";
      } else if (val == "+/-") {
        if (display.val != "" && display.val != "0") {
          if (display.val[0] == "-") {
            //remove -
            display.val = display.val.slice(1);
          } else {
            //add -
            display.val = "-" + display.val;
          }
        }
      } else if (val == "%") {
        display.val = Number(display.val) / 100;
      }
    } else {
      //digits or .
      if (val == ".") {
        //don't add multiple decimal places
        if (display.val != "" && !display.val.includes(val)) {
          display.val += val;
        }
      }
      //not a dor, number instead
      else if (display.val == "0") {
        display.val = val;
      } else {
        display.val += val;
      }
    }
  });

  //add button to calculator
  document.getElementById("buttons").appendChild(btn);
}
