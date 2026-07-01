import { useState } from "react";
import Header from "./components/Header";
import Flatmates from "./components/Flatmates";
import Tabs from "./components/Tabs";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Settlement from "./components/Settlement";

export default function App() {
  // const [inputToggle, setInputToggle] = useState(false);
  const [activeTab, setActiveTab] = useState("expenses");
  const [flatmates, setFlatmates] = useState(["Farman","Mohsin","Naved","Wahid","Ravi Kishor"]);
  const [expenses, setExpenses] = useState([
    { id: 1, title: "Groceries", amount: 1200, paidBy: "Farman", splitAmong: ["Farman","Mohsin","Naved"], date: "29/06/2026", category: "Food" },
    { id: 2, title: "Electricity Bill", amount: 850, paidBy: "Mohsin", splitAmong: ["Farman","Mohsin","Naved","Wahid"], date: "25/06/2026", category: "Bills" },
    { id: 3, title: "Dinner", amount: 1800, paidBy: "Naved", splitAmong: ["Farman","Naved"], date: "22/06/2026", category: "Food" },
  ]);

  // ── Handlers ──────────────────────────────────────────
  const addFlatmate = (name) => {
    setFlatmates([...flatmates, name]);
  };

  const deleteFlatmate = (name) => {
    setFlatmates(flatmates.filter((f) => f !== name));
  };

  const addExpense = (newExpense) => {
    setExpenses([...expenses, { ...newExpense, id: Date.now() }]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  // ── Calculations ──────────────────────────────────────
  const calculateBalances = () => {
  const balances = {};


  expenses.forEach((exp) => {
    if (!(exp.paidBy in balances)) balances[exp.paidBy] = 0;
    exp.splitAmong.forEach((p) => {
      if (!(p in balances)) balances[p] = 0;
    });
  });

  // Current flatmates bhi
  flatmates.forEach((p) => {
    if (!(p in balances)) balances[p] = 0;
  });

  // alculation
  expenses.forEach((exp) => {
    const share = exp.amount / exp.splitAmong.length;
    balances[exp.paidBy] += exp.amount;
    exp.splitAmong.forEach((p) => (balances[p] -= share));
  });

  return balances;
};

  const calculateSettlements = (balances) => {
    const bal = { ...balances };
    const settlements = [];
    while (true) {
      const maxC = Object.entries(bal).reduce((a, b) => (a[1] > b[1] ? a : b));
      const maxD = Object.entries(bal).reduce((a, b) => (a[1] < b[1] ? a : b));
      if (maxC[1] <= 0.01) break;
      const amount = Math.min(maxC[1], Math.abs(maxD[1]));
      settlements.push({ from: maxD[0], to: maxC[0], amount: amount.toFixed(2) });
      bal[maxC[0]] -= amount;
      bal[maxD[0]] += amount;
    }
    return settlements;
  };

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const balances = calculateBalances();
  const settlements = calculateSettlements(balances);

  return (
    <div className="min-h-screen w-full bg-[#0f0e1a] text-[#e8e6f0] font-inter">
      <Header total={total} expenseCount={expenses.length} />

      <div className="p-6">
        <div className="max-w-130 mx-auto pb-25">
          <Flatmates
            flatmates={flatmates}
            onAdd={addFlatmate}
            onDelete={deleteFlatmate}
          />

          <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

          {activeTab === "expenses" && (
            <>
              <ExpenseForm flatmates={flatmates} onAdd={addExpense} />
              <ExpenseList expenses={expenses} onDelete={deleteExpense} />
            </>
          )}

          {activeTab === "settle" && (
            <Settlement balances={balances} settlements={settlements} />
          )}
        </div>
      </div>
    </div>
  );
}