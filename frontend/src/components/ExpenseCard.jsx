export default function ExpenseCard({ expense, onDelete }) {
  return (
    <div className="mb-2.5 flex items-center gap-3 rounded-[14px] border border-[#2a2845] bg-[#1a1830] px-4 py-3.5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(67,191,158,0.267)] bg-[rgba(67,191,158,0.133)] text-[18px]">
        🍕
      </div>
      <div className="min-w-0 flex-1">
        <div className="overflow-hidden text-ellipsis whitespace-nowrap text-sm font-semibold">
          {expense.title}
        </div>
        <div className="mt-0.5 text-xs text-[#7b78a8]">
          <span className="text-green-400">Split b/w: </span>
          {expense.splitAmong.join(", ")}
        </div>
        <div className="mt-0.5 text-xs text-[#7b78a8]">
          Paid by <span className="text-[#43bf9e]">{expense.paidBy}</span>
          {" "}· Split {expense.splitAmong.length} ways · {expense.date}
        </div>
      </div>
      <div className="shrink-0 text-right">
        <div className="text-base font-bold text-white">₹{expense.amount}</div>
        <div className="text-orange-400 text-xs">
          {(expense.amount / expense.splitAmong.length).toFixed(2)} /Person
        </div>
        <button onClick={() => onDelete(expense.id)}
          className="mt-0.5 cursor-pointer border-none bg-none text-xs text-[#4a4870] hover:text-red-400">
          🗑
        </button>
      </div>
    </div>
  );
}