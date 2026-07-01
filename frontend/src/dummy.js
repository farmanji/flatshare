import { useState } from "react";
import Logo from "./components/Logo";

// ── Repeated classes variables ──────────────────────────
const cls = {
  input:
    "bg-[#0f0e1a] border border-[#2a2845] rounded-[10px] px-3.25 py-2.5 text-[#e8e6f0] text-sm outline-none",
  card: "bg-[#1a1830] border border-[#2a2845] rounded-[10px]",
  label: "text-[11px] text-[#9b98c8] uppercase tracking-[1px]",
  value: "text-[26px] font-extrabold text-white",
  tag: "flex items-center gap-1.5 bg-[#1a1830] border border-[#6c63ff44] rounded-2xl pl-1.5 pr-3 py-1.25",
  splitBtn:
    "flex items-center gap-1.25 px-2.5 py-1.25 rounded-2xl border border-[#2a2845] bg-transparent text-[#7b78a8] cursor-pointer text-xs font-semibold transition duration-150",
  splitBtnActive:
    "flex items-center gap-1.25 px-2.5 py-1.25 rounded-2xl border border-[#6c63ff] bg-transparent text-white cursor-pointer text-xs font-semibold transition duration-150",
};

export default function App() {
  const [inputToggle, setInputToggle] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [expenseError, setExpenseError] = useState(false);
  const [activeTab, setActiveTab] = useState("expenses");
  const [flatmates, setFlatmates] = useState([
    "Farman",
    "Mohsin",
    "Naved",
    "Wahid",
    "Ravi Kishor",
  ]);
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      title: "Groceries",
      amount: 1200,
      paidBy: "Farman",
      splitAmong: ["Farman", "Mohsin", "Naved"],
      date: "29/06/2026",
      category: "Food",
    },
    {
      id: 2,
      title: "Electricity Bill",
      amount: 850,
      paidBy: "Mohsin",
      splitAmong: ["Farman", "Mohsin", "Naved", "Wahid"],
      date: "25/06/2026",
      category: "Bills",
    },
    {
      id: 3,
      title: "Dinner",
      amount: 1800,
      paidBy: "Naved",
      splitAmong: ["Farman", "Naved"],
      date: "22/06/2026",
      category: "Food",
    },
  ]);

  const total = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );
  // const
  const [form, setForm] = useState({
    title: "",
    amount: "",
    paidBy: "",
    splitAmong: [],
  });
  // Add expenses
  const handleFormChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addexpenses = () => {
    if (
      !form.title ||
      !form.amount ||
      !form.paidBy ||
      form.splitAmong.length == 0
    ) {
      setExpenseError(true);
      return;
    }
    const newExpense = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount),
      splitAmong: form.splitAmong,
      date: new Date().toLocaleDateString(),
    };

    setExpenses([...expenses, newExpense]);
    setExpenseError(false);

    setForm({
      title: "",
      amount: "",
      paidBy: "",
      splitAmong: [],
    });
  };
  // Add flatemate
  const addFlatemate = () => {
    const name = input.trim();

    const duplicate = flatmates.some(
      (item) => item.toLowerCase() === name.toLowerCase()
    );

    if (name && !duplicate) {
      setFlatmates([...flatmates, name]);
      setInput("");
      setError(false);
    } else {
      setError(true);
    }
  };

  //  handle submit for split flatmates
  const handleSplit = (name) => {
    if (form.splitAmong.includes(name)) {
      setForm({
        ...form,
        splitAmong: form.splitAmong.filter((item) => item !== name),
      });
    } else {
      setForm({
        ...form,
        splitAmong: [...form.splitAmong, name],
      });
    }
  };
  // Remove/deleteFlatemates
  const deleteFlatemates = (name) => {
    const updatedlist = flatmates.filter((fname) => fname !== name);
    setFlatmates(updatedlist);
  };
  const deleteExpense = (id) => {
    const deleteExpenses = expenses.filter((exp) => exp.id !== id);
    setExpenses(deleteExpenses);
  };

  // calculations
  const calculateBalances = () => {
    const balances = {};

    flatmates.forEach((person) => {
      balances[person] = 0;
    });

    expenses.forEach((expense) => {
      const share = expense.amount / expense.splitAmong.length;

      balances[expense.paidBy] += expense.amount;

      expense.splitAmong.forEach((person) => {
        balances[person] -= share;
      });
    });

    return balances;
  };
  const balances = calculateBalances();
  const calculateSettlements = () => {
    // Balances copy
    const bal = { ...balances };

    const settlements = [];

    // when given and taken remainded
    while (true) {
      // max taker and max giver
      const maxCreditor = Object.entries(bal).reduce((a, b) =>
        a[1] > b[1] ? a : b
      );
      const maxDebtor = Object.entries(bal).reduce((a, b) =>
        a[1] < b[1] ? a : b
      );

      // if both are almost zero
      if (Math.abs(maxCreditor[1]) < 0.01 && Math.abs(maxDebtor[1]) < 0.01)
        break;
      if (maxCreditor[1] <= 0.01) break; // koi lene wala nahi

      // settle which one is small
      const amount = Math.min(maxCreditor[1], Math.abs(maxDebtor[1]));

      settlements.push({
        from: maxDebtor[0], // he will give
        to: maxCreditor[0], // he will give
        amount: amount.toFixed(2),
      });

      // Balance update
      bal[maxCreditor[0]] -= amount;
      bal[maxDebtor[0]] += amount;
    }

    return settlements;
  };

  const settlements = calculateSettlements();

  console.log(balances);
  return (
    <div className="min-h-screen w-full bg-[#0f0e1a] text-[#e8e6f0] font-inter">
      {/* ── Header ── */}
      <div className="w-full border-b-2 border-[#2a2845]">
        <div className="bg-[linear-gradient(135deg,rgb(26,24,48)_0%,rgb(15,14,26)_100%)] p-6">
          <div className="max-w-130 my-0 mx-auto">
            {/* Logo */}
           
            <Logo/>
            {/* Total Spent Card */}
            <div className="mt-4 bg-linear-to-br from-[#6c63ff22] to-[#c471ed22] border border-[#6c63ff44] rounded-[14px] px-4.5 py-3.5 flex justify-between items-center">
              <div>
                <div className={cls.label}>Total Spent</div>
                <div className={cls.value}>₹{total}</div>
              </div>
              <div className="text-right">
                <div className={cls.label}>Expenses</div>
                <div className={cls.value}>{expenses.length}</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Main Content ── */}
        <div className="p-6">
          <div className="max-w-130 my-0 mx-auto pb-25">
            {/* Flatmates Section */}
            <div className="mt-5">
              <div className="flex justify-between items-center mb-2.5">
                <span className={`${cls.label} text-[13px] font-semibold`}>
                  Flatmates
                </span>
                <button
                  onClick={() => setInputToggle(true)}
                  className="bg-[#6c63ff22] border border-[#6c63ff55] text-[#6c63ff] rounded-lg px-3 py-1 text-[13px] cursor-pointer"
                >
                  + Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {flatmates.map((name) => (
                  <div key={name} className={cls.tag}>
                    <div className="w-6 h-6 rounded-full bg-[#6c63ff] flex items-center justify-center text-[11px] font-bold text-white">
                      {name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-[13px]">{name}</span>
                    <button
                      onClick={() => deleteFlatemates(name)}
                      className="bg-none border-none text-[#7b78a8] cursor-pointer text-sm p-0 leading-none hover:text-red-600"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              {inputToggle && (
                <div className="mt-2.5 flex wrap gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    type="text"
                    placeholder="Friend's name..."
                    className="rounded-xl border border-[#2a2845] bg-[#0f0e1a] px-3.25 py-2.5 text-sm text-[#e8e6f0] outline-none"
                  />
                  <button
                    onClick={addFlatemate}
                    className="rounded-xl bg-linear-to-br from-[#6c63ff] to-[#c471ed] px-4.5 py-2.5 text-sm font-bold text-white cursor-pointer"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => {
                      setInputToggle(false);
                      setError(false);
                    }}
                    className="rounded-xl border border-[#2a2845] bg-transparent px-3.5 py-2.5 text-sm text-[#7b78a8] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
              {inputToggle && error && (
                <p className="text-sm text-red-600 pl-2 mt-2">
                  Duplicate or blank entry
                </p>
              )}
            </div>

            {/* Tab Buttons */}
            <div className="flex gap-1 mt-6 bg-[#1a1830] rounded-xl p-1">
              <button
                onClick={() => setActiveTab("expenses")}
                className={`flex-1 py-2 rounded-[9px] font-semibold text-sm cursor-pointer ${
                  activeTab === "expenses"
                    ? "bg-[#6c63ff] text-white"
                    : "text-[#7b78a8]"
                }`}
              >
                💸 Expenses
              </button>

              <button
                onClick={() => setActiveTab("settle")}
                className={`flex-1 py-2 rounded-[9px] font-semibold text-sm cursor-pointer ${
                  activeTab === "settle"
                    ? "bg-[#6c63ff] text-white"
                    : "text-[#7b78a8]"
                }`}
              >
                ✅ Settle Up
              </button>
            </div>

            {/* Add Expense Card */}
            {activeTab === "expenses" && (
              <>
                <div className={`${cls.card} p-4.5 mt-4`}>
                  <div className="text-sm font-bold mb-3.5 text-[#c4c1e0]">
                    Add Expense
                  </div>

                  <input
                    name={"title"}
                    value={form.title}
                    onChange={handleFormChange}
                    placeholder="What was it? (e.g. Groceries)"
                    className={`${cls.input} w-full box-border mb-2.5`}
                  />

                  <div className="flex gap-2 mb-2.5">
                    <input
                      name="amount"
                      value={form.amount}
                      onChange={handleFormChange}
                      placeholder="₹ Amount"
                      type="number"
                      className={`${cls.input} flex-1`}
                    />
                    <select
                      className={`${cls.input} flex-1`}
                      name="paidBy"
                      value={form.paidBy}
                      onChange={handleFormChange}
                    >
                      <option value="">Paid by...</option>
                      {flatmates.map((name) => (
                        <option key={name}>{name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Split Among */}
                  <div className="mb-3">
                    {expenseError && (
                      <p className="text-red-500 text-sm">
                        Please fill all fields & select split among
                      </p>
                    )}
                    <div className="text-xs text-[#7b78a8] mb-1.5">
                      Split among:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {flatmates.map((name) => (
                        <button
                          key={name}
                          onClick={() => handleSplit(name)}
                          className={
                            form.splitAmong.includes(name)
                              ? cls.splitBtnActive
                              : cls.splitBtn
                          }
                        >
                          <span>{name.charAt(0)}</span> {name}
                        </button>
                      ))}
                      <button
                        className={cls.splitBtn}
                        onClick={() =>
                          setForm({
                            ...form,
                            splitAmong: [...flatmates],
                          })
                        }
                      >
                        All
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={addexpenses}
                    className="bg-linear-to-br from-[#6c63ff] to-[#c471ed] border-none rounded-[10px] text-white p-2.75 text-[15px] font-bold cursor-pointer w-full"
                  >
                    Add Expense
                  </button>
                </div>

                <div className="mt-4">
                  <div className="mt-4">
                    {/* <!-- Item 1: Travel --> */}
                    {expenses.map((prod) => (
                      <div
                        key={prod.id}
                        className="mb-2.5 flex items-center gap-3 rounded-[14px] border border-[#2a2845] bg-[#1a1830] px-4 py-3.5"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(67,191,158,0.267)] bg-[rgba(67,191,158,0.133)] text-[18px]">
                          🍕
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="overflow-hidden text-ellipsis whitespace-nowrap text-sm font-semibold">
                            {prod.title}
                          </div>

                          <div className="mt-0.5 text-xs text-[#7b78a8]">
                            <span className=" text-green-400">
                              Split b/w :{" "}
                            </span>{" "}
                            {prod.splitAmong.map((splitTo) => (
                              <span key={splitTo} className="mr-2">
                                {splitTo},
                              </span>
                            ))}
                          </div>

                          <div className="mt-0.5 text-xs text-[#7b78a8]">
                            Paid by{" "}
                            <span className="text-[#43bf9e]">
                              {prod.paidBy}
                            </span>{" "}
                            · Split {prod.splitAmong.length} ways · {prod.date}
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="text-base font-bold text-white">
                            ₹{prod.amount}
                            <br />
                            <span className="text-orange-400 text-xs">
                              {prod.amount / prod.splitAmong.length} /Person
                            </span>
                          </div>
                          <button
                            onClick={() => deleteExpense(prod.id)}
                            className="mt-0.5 cursor-pointer border-none bg-none text-xs text-[#4a4870]"
                          >
                            🗑
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
            {activeTab == "settle" && (
              <>
                <div className={`${cls.card} p-4.5 mt-4`}>
                  {/* <div className="text-sm font-bold mb-3.5 text-[#c4c1e0]"> */}
                  <div className="mb-3.5 text-sm font-bold text-[#c4c1e0]">
                    Balances
                  </div>

                  <div className="space-y-2.5">
                    {Object.entries(balances).map(([name, balance]) => (
                      <div key={name} className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#6c63ff] text-xs font-bold text-white">
                          {name.charAt(0)}
                        </div>

                        <div className="flex-1">
                          <div className="text-sm font-semibold">{name}</div>
                        </div>

                        <div
                          className={`text-sm font-bold ${
                            balance === 0
                              ? "text-gray-400"
                              : balance > 0
                              ? "text-green-400"
                              : "text-red-400"
                          }`}
                        >
                          {balance === 0
                            ? "✓ Settled"
                            : balance > 0
                            ? `+₹${balance.toFixed(2)} gets back`
                            : `-₹${Math.abs(balance.toFixed(2))} owes`}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-2.5 text-[13px] font-semibold tracking-wider text-[#9b98c8] uppercase">
                    Who pays whom
                  </div>

                  {settlements.length === 0 ? (
                    <div className="text-center text-[#4a4870] py-6 text-sm">
                      ✓ Everyone is settled up!
                    </div>
                  ) : (
                    settlements.map((s, i) => (
                      <div
                        key={i}
                        className="mb-2.5 flex items-center gap-2.5 rounded-[14px] border border-[#2a2845] bg-[#1a1830] px-4 py-3.5"
                      >
                        {/* From avatar */}
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500/80 text-xs font-bold text-white shrink-0">
                          {s.from.charAt(0)}
                        </div>

                        {/* Text */}
                        <div className="flex-1 text-sm">
                          <span className="font-semibold text-red-400">
                            {s.from}
                          </span>
                          <span className="text-[#4a4870]"> pays </span>
                          <span className="font-semibold text-green-400">
                            {s.to}
                          </span>
                        </div>

                        {/* Amount */}
                        <div className="text-sm font-bold text-[#ffb347]">
                          ₹{s.amount}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
