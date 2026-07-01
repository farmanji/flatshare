export default function BalanceCard({ name, balance }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#6c63ff] text-xs font-bold text-white">
        {name.charAt(0)}
      </div>
      <div className="flex-1 text-sm font-semibold">{name}</div>
      <div className={`text-sm font-bold ${
        balance === 0 ? "text-gray-400" : balance > 0 ? "text-green-400" : "text-red-400"
      }`}>
        {balance === 0
          ? "✓ Settled"
          : balance > 0
          ? `+₹${balance.toFixed(2)} gets back`
          : `-₹${Math.abs(balance).toFixed(2)} owes`}
      </div>
    </div>
  );
}