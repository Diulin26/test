import { Navigate, Route, Routes } from "react-router-dom";
import { ExpenseProvider } from "./context/ExpenseContext";
import Home from "./pages/Home";
import AddExpense from "./pages/AddExpense";

export default function App() {
  return (
    <ExpenseProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddExpense />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ExpenseProvider>
  );
}
