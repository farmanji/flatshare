import { useState } from "react";

const cls = {
  tag: "flex items-center gap-1.5 bg-[#1a1830] border border-[#6c63ff44] rounded-2xl pl-1.5 pr-3 py-1.25",
};

export default function Flatmates({ flatmates, onAdd, onDelete }) {
  const [inputToggle, setInputToggle] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  const handleAdd = () => {
    const name = input.trim();
    const duplicate = flatmates.some((f) => f.toLowerCase() === name.toLowerCase());
    if (name && !duplicate) {
      onAdd(name);
      setInput("");
      setInputToggle(false);
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <div className="mt-5">
      <div className="flex justify-between items-center mb-2.5">
        <span className="text-[13px] font-semibold text-[#9b98c8] uppercase tracking-[1px]">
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
              onClick={() => onDelete(name)}
              className="bg-none border-none text-[#7b78a8] cursor-pointer text-sm p-0 leading-none hover:text-red-500"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {inputToggle && (
        <div className="mt-2.5 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Friend's name..."
            className="rounded-xl border border-[#2a2845] bg-[#0f0e1a] px-3.25 py-2.5 text-sm text-[#e8e6f0] outline-none"
          />
          <button onClick={handleAdd} className="rounded-xl bg-linear-to-br from-[#6c63ff] to-[#c471ed] px-4.5 py-2.5 text-sm font-bold text-white cursor-pointer">
            Add
          </button>
          <button onClick={() => { setInputToggle(false); setError(false); }} className="rounded-xl border border-[#2a2845] bg-transparent px-3.5 py-2.5 text-sm text-[#7b78a8] cursor-pointer">
            Cancel
          </button>
        </div>
      )}
      {inputToggle && error && (
        <p className="text-sm text-red-500 pl-2 mt-2">Duplicate or blank entry</p>
      )}
    </div>
  );
}