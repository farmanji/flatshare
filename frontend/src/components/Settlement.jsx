import BalanceCard from "./BalanceCard";

export default function Settlement({ balances, settlements }) {
  return (
    <>
      {/* Balances */}
      <div className="bg-[#1a1830] border border-[#2a2845] rounded-[10px] p-4.5 mt-4">
        <div className="text-sm font-bold mb-3.5 text-[#c4c1e0]">Balances</div>
        <div className="space-y-2.5">
          {Object.entries(balances).map(([name, balance]) => (
            <BalanceCard key={name} name={name} balance={balance} />
          ))}
        </div>
      </div>

      {/* Who pays whom */}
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
            <div key={i} className="mb-2.5 flex items-center gap-2.5 rounded-[14px] border border-[#2a2845] bg-[#1a1830] px-4 py-3.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500/80 text-xs font-bold text-white shrink-0">
                {s.from.charAt(0)}
              </div>
              <div className="flex-1 text-sm">
                <span className="font-semibold text-red-400">{s.from}</span>
                <span className="text-[#4a4870]"> pays </span>
                <span className="font-semibold text-green-400">{s.to}</span>
              </div>
              <div className="text-sm font-bold text-[#ffb347]">₹{s.amount}</div>
            </div>
          ))
        )}
      </div>
    </>
  );
}