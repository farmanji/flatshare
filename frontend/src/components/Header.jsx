import Logo from "./Logo";

export default function Header({ total, expenseCount }) {
  return (
    <div className="bg-[linear-gradient(135deg,rgb(26,24,48)_0%,rgb(15,14,26)_100%)] p-6 border-b-2 border-[#2a2845]">
      <div className="max-w-130 mx-auto">
        <Logo />
        <div className="mt-4 bg-linear-to-br from-[#6c63ff22] to-[#c471ed22] border border-[#6c63ff44] rounded-[14px] px-4.5 py-3.5 flex justify-between items-center">
          <div>
            <div className="text-[11px] text-[#9b98c8] uppercase tracking-[1px]">Total Spents</div>
            <div className="text-[26px] font-extrabold text-white">₹{total}</div>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-[#9b98c8] uppercase tracking-[1px]">Expenses</div>
            <div className="text-[26px] font-extrabold text-white">{expenseCount}</div>
          </div>
        </div>
      </div>
    </div>
  );
}