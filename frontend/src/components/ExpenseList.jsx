import ExpenseCard from "./ExpenseCard";

export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="text-center text-[#4a4870] py-10 text-sm">
        No expenses yet. Add your first one! 👆
      </div>
    );
  }

  return (
    <div className="mt-4">
      {expenses.map((exp) => (
        <ExpenseCard key={exp.id} expense={exp} onDelete={onDelete} />
      ))}
    </div>
  );
}