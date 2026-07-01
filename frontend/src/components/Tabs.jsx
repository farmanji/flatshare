export default function Tabs({ activeTab, setActiveTab }) {
  return (
    <div className="flex gap-1 mt-6 bg-[#1a1830] rounded-xl p-1">
      {[
        { id: "expenses", label: "💸 Expenses" },
        { id: "settle",   label: "✅ Settle Up" },
      ].map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex-1 py-2 rounded-[9px] font-semibold text-sm cursor-pointer transition-all ${
            activeTab === tab.id
              ? "bg-[#6c63ff] text-white"
              : "text-[#7b78a8] bg-transparent"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}