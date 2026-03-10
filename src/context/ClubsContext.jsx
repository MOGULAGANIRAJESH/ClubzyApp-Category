import React, { createContext, useContext, useEffect, useState } from "react";

const ClubsContext = createContext(null);

// Default clubs
const DEFAULT_CLUBS = [
  {
    id: 1,
    name: "React Enthusiasts Society",
    category: "Technology",
    members: [
      { id: 101, name: "Alice Johnson", role: "Admin" },
      { id: 102, name: "Mark Spencer", role: "Member" },
    ],
  },
  {
    id: 2,
    name: "Community Gamers Guild",
    category: "Gaming",
    members: [{ id: 201, name: "Chris Nolan", role: "Admin" }],
  },
  {
    id: 3,
    name: "FitLife Warriors",
    category: "Fitness",
    members: [{ id: 301, name: "Rajesh", role: "Admin" }],
  },
];

export const ClubsProvider = ({ children }) => {
  const [clubs, setClubs] = useState(() => {
    const saved = localStorage.getItem("clubs");
    const savedClubs = saved ? JSON.parse(saved) : [];

    // Merge DEFAULT_CLUBS and savedClubs without duplicates (by id)
    const merged = [...DEFAULT_CLUBS];
    savedClubs.forEach((c) => {
      if (!merged.find((m) => m.id === c.id)) {
        merged.push(c);
      }
    });

    return merged;
  });

  // Persist clubs to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("clubs", JSON.stringify(clubs));
  }, [clubs]);

  // Add a new club
  const addClub = (name, category = "General") => {
    if (!name.trim()) return;

    if (clubs.find((c) => c.name.toLowerCase() === name.trim().toLowerCase())) {
      alert("Club with this name already exists!");
      return;
    }

    setClubs((prev) => [
      ...prev,
      { id: Date.now(), name: name.trim(), category, members: [] },
    ]);
  };

  // Add a new member to a club
  const addMember = (clubId, memberName) => {
    if (!memberName.trim()) return;

    setClubs((prev) =>
      prev.map((club) =>
        club.id === Number(clubId)
          ? {
              ...club,
              members: [
                ...club.members,
                { id: Date.now(), name: memberName.trim(), role: "Member" },
              ],
            }
          : club
      )
    );
  };

  // ✅ Remove a club by ID
  const removeClub = (clubId) => {
    if (!window.confirm("Are you sure you want to remove this club?")) return;

    setClubs((prev) => prev.filter((club) => club.id !== Number(clubId)));
  };

  // Get a club by ID
  const getClubById = (id) => clubs.find((c) => c.id === Number(id));

  // Reset clubs to default
  const resetClubs = () => setClubs(DEFAULT_CLUBS);

  return (
    <ClubsContext.Provider
      value={{ clubs, addClub, addMember, removeClub, getClubById, resetClubs }}
    >
      {children}
    </ClubsContext.Provider>
  );
};

// Custom hook
export const useClubs = () => {
  const context = useContext(ClubsContext);
  if (!context)
    throw new Error("useClubs must be used inside ClubsProvider");
  return context;
};
