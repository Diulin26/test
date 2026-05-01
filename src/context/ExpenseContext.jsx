import { createContext, useMemo, useState } from "react";

export const ExpenseContext = createContext(null);

const initialHabits = [
  {
    id: "habit-1",
    name: "Morning Stretch",
    frequency: "Hằng ngày",
    streak: 12,
    completed: true,
  },
  {
    id: "habit-2",
    name: "Drink Water",
    frequency: "Hằng ngày",
    streak: 21,
    completed: true,
  },
  {
    id: "habit-3",
    name: "Read 20 Pages",
    frequency: "Hằng tuần",
    streak: 6,
    completed: false,
  },
];

const createExpenseId = () =>
  `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;

export function ExpenseProvider({ children }) {
  const [habits, setHabits] = useState(initialHabits);

  // README 4.1: state thói quen được quản lý tập trung ở Context.
  const addHabit = (habit) => {
    setHabits((current) => [
      ...current,
      {
        id: habit.name,
        name: habit.frequency,
        frequency: habit.frequency,
        streak: 0,
        completed: false,
      },
    ]);
  };

  // README 4.1: cho phép đánh dấu hoàn thành / bỏ hoàn thành từng thói quen.
  const toggleHabitComplete = (habitId) => {
    setHabits((current) =>
      current.map((h) =>
        h.id === habitId
          ? {
              ...h,
              completed: !h.completed,
              streak: !h.completed ? h.streak + 1 : Math.max(0, h.streak - 1),
            }
          : h,
      ),
    );
  };

  const value = useMemo(
    () => ({
      habits,
      addHabit,
      toggleHabitComplete,
    }),
    [habits],
  );

  return (
    <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
  );
}
