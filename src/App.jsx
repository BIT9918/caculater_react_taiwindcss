import { useState } from "react";
function App() {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState(null);
  const [operator, setOperator] = useState(null);
  const [reset, setReset] = useState(false);
  if (display === "404") {
    setDisplay("Lve Not Found💔");
  }
  if (display === "200") {
    setDisplay("Love OK ❤️");
  }
  if (display === "408") {
    setDisplay("Doesn`t have time");
  }
  const buttons = [
    "C",
    "CE",
    "×",
    "÷",
    "9",
    "8",
    "7",
    "−",
    "6",
    "5",
    "4",
    "+",
    "3",
    "2",
    "1",
    "%",
    "0",
    ".",
    "=",
  ];
  const calculate = (a, b, op) => {
    a = Number(a);
    b = Number(b);
    if (op === "+") return a + b;
    if (op === "−") return a - b;
    if (op === "×") return a * b;
    if (op === "÷") return b === 0 ? "Error" : a / b;
    if (op === "%") return a % b;
    return b;
  };
  const handleClick = (val) => {
    if (!isNaN(val)) {
      if (display === "0" || reset) {
        setDisplay(val);
        setReset(false);
      } else {
        setDisplay(display + val);
      }
      return;
    }
    if (val === ".") {
      if (!display.includes(".")) setDisplay(display + ".");
      return;
    }
    if (operator && prev !== null && !reset) {
      const result = calculate(prev, display, operator);
      setDisplay(String(result));
      setPrev(String(result));
      setOperator(val);
      setReset(true);
      return;
    }
    if (val === "C") {
      setDisplay("0");
      setPrev(null);
      setOperator(null);
      return;
    }
    if (val === "CE") {
      setDisplay("0");
      return;
    }
    if (val === "=") {
      if (operator && prev !== null) {
        const result = calculate(prev, display, operator);
        setDisplay(String(result));
        setPrev(null);
        setOperator(null);
        setReset(true);
      }
      return;
    }
    setPrev(display);
    setOperator(val);
    setReset(true);
  };
  return (
    <div className="w-screen h-screen bg-[#050d1a] relative overflow-hidden flex items-center justify-center">
      <div className="absolute -top-48 -left-48 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-blue-600 to-purple-700 blur-3xl opacity-90" />
      <div className="absolute -bottom-48 -right-48 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-green-400 to-lime-500 blur-3xl opacity-90" />
      {/* Calculator the user input */}
      <div className="relative z-10 w-[360px] rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden">
        {/* Display the number */}
        <div className="h-[120px] px-6 py-5 text-right text-white">
          <p className="text-sm opacity-60">
            {prev} {operator}
          </p>
          <h1 className="text-4xl font-semibold mt-2 break-all">{display}</h1>
        </div>
        {/* Btn click */}
        <div className="grid grid-cols-4 bg-white/10">
          {buttons.map((btn, i) => (
            <button
              key={i}
              onClick={() => handleClick(btn)}
              className={`
                h-[80px] text-lg font-medium
                bg-white/5 border border-white/10
                hover:bg-white/10 active:scale-95 transition
                ${btn === "=" && "col-span-2 bg-green-500/70 hover:bg-green-500 text-white"}
                ${(btn === "+" || btn === "−" || btn === "×" || btn === "÷" || btn === "%") && "text-blue-300"}
                ${(btn === "C" || btn === "CE") && "text-red-300"} text-white `}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
export default App;
