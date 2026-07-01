import { useState } from "react";

const cls = {
  input: "bg-[#0f0e1a] border border-[#2a2845] rounded-[10px] px-3.25 py-2.5 text-[#e8e6f0] text-sm outline-none",
  splitBtn: "flex items-center gap-1.25 px-2.5 py-1.25 rounded-2xl border border-[#2a2845] bg-transparent text-[#7b78a8] cursor-pointer text-xs font-semibold transition duration-150",
  splitBtnActive: "flex items-center gap-1.25 px-2.5 py-1.25 rounded-2xl border border-[#6c63ff] bg-transparent text-white cursor-pointer text-xs font-semibold transition duration-150",
};

export default function ExpenseForm({ flatmates, onAdd }) {
  const [form, setForm] = useState({ title: "", amount: "", paidBy: "", splitAmong: [] });
  const [error, setError] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSplit = (name) => {
    setForm({
      ...form,
      splitAmong: form.splitAmong.includes(name)
        ? form.splitAmong.filter((n) => n !== name)
        : [...form.splitAmong, name],
    });
  };

  const handleSubmit = () => {
    if (!form.title || !form.amount || !form.paidBy || form.splitAmong.length === 0) {
      setError(true);
      return;
    }
    onAdd({ ...form, amount: Number(form.amount), date: new Date().toLocaleDateString() });
    setForm({ title: "", amount: "", paidBy: "", splitAmong: [] });
    setError(false);
  };

  return (
    <div className="bg-[#1a1830] border border-[#2a2845] rounded-[10px] p-4.5 mt-4">
      <div className="text-sm font-bold mb-3.5 text-[#c4c1e0]">Add Expense</div>

      <input name="title" value={form.title} onChange={handleChange}
        placeholder="What was it? (e.g. Groceries)"
        className={`${cls.input} w-full box-border mb-2.5`} />

      <div className="flex gap-2 mb-2.5">
        <input name="amount" value={form.amount} onChange={handleChange}
          placeholder="₹ Amount" type="number" className={`${cls.input} flex-1`} />
        <select name="paidBy" value={form.paidBy} onChange={handleChange}
          className={`${cls.input} flex-1`}>
          <option value="">Paid by...</option>
          {flatmates.map((n) => <option key={n}>{n}</option>)}
        </select>
      </div>

      <div className="mb-3">
        {error && <p className="text-red-500 text-sm mb-1">Please fill all fields & select split among</p>}
        <div className="text-xs text-[#7b78a8] mb-1.5">Split among:</div>
        <div className="flex flex-wrap gap-1.5">
          {flatmates.map((name) => (
            <button key={name} onClick={() => handleSplit(name)}
              className={form.splitAmong.includes(name) ? cls.splitBtnActive : cls.splitBtn}>
              {name.charAt(0)} {name}
            </button>
          ))}
          <button onClick={() => setForm({ ...form, splitAmong: form.splitAmong.length === flatmates.length ? [] : [...flatmates] })}
            className={form.splitAmong.length === flatmates.length ? cls.splitBtnActive : cls.splitBtn}>
            All
          </button>
        </div>
      </div>

      <button onClick={handleSubmit}
        className="bg-linear-to-br from-[#6c63ff] to-[#c471ed] border-none rounded-[10px] text-white p-2.75 text-[15px] font-bold cursor-pointer w-full">
        Add Expense
      </button>
    </div>
  );
}