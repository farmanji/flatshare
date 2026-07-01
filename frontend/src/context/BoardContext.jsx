import { createContext, useContext, useState } from "react";

const BoardContext = createContext();


const initialCards = [
  {
    id: 1,
    title: "Create wireframes for dashboard",
    description: "Sketch low-fi layouts for board and modal views.",
    status: "todo",
    priority: "high",
    dueDate: "2024-06-20",
    tags: ["DESIGN", "UX"],
  },
  {
    id: 2,
    title: "Build Context API store",
    description: "Setup global state with useState.",
    status: "inprogress",
    priority: "high",
    dueDate: "2024-06-25",
    tags: ["FRONTEND", "API"],
  },
  {
    id: 3,
    title: "Responsive CSS for mobile",
    description: "Fix layout on small screens.",
    status: "inprogress",
    priority: "low",
    dueDate: "2024-07-02",
    tags: ["UX"],
  },
  {
    id: 4,
    title: "Color palette & typography",
    description: "Finalize dark theme tokens and font scale.",
    status: "inreview",
    priority: "medium",
    dueDate: "2024-06-24",
    tags: ["DESIGN"],
  },
  {
    id: 5,
    title: "Setup ESLint + Prettier",
    description: "",
    status: "done",
    priority: "low",
    dueDate: "",
    tags: ["FRONTEND"],
  },
];

export function BoardProvider({ children }) {
  const [cards, setCards] = useState(initialCards);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [darkMode, setDarkMode] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  // ── Card Actions ──────────────────────────────
  const addCard = (newCard) => {
    setCards([...cards, { ...newCard, id: Date.now() }]);
  };

  const deleteCard = (id) => {
    setCards(cards.filter((c) => c.id !== id));
  };

  const editCard = (id, updates) => {
    setCards(cards.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  // Yeh sabse important — card ek column se doosre mein move karta hai
  const moveCard = (id, newStatus) => {
    setCards(cards.map((c) => (c.id === id ? { ...c, status: newStatus } : c)));
  };

  // ── Filtered cards — search + priority dono apply hote hain ──
  const filteredCards = cards.filter((card) => {
    const matchSearch = card.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchPriority =
      filterPriority === "all" || card.priority === filterPriority;
    return matchSearch && matchPriority;
  });

  return (
    <BoardContext.Provider
      value={{
        // State
        cards,
        filteredCards,
        searchQuery,
        filterPriority,
        darkMode,
        showAddModal,
        selectedCard,
        // Actions
        addCard,
        deleteCard,
        editCard,
        moveCard,
        setSearchQuery,
        setFilterPriority,
        setDarkMode,
        setShowAddModal,
        setSelectedCard,
      }}
    >
      {children}
    </BoardContext.Provider>
  );
}

// Custom hook 
export const useBoard = () => useContext(BoardContext);