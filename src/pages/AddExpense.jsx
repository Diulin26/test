import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ExpenseContext } from "../context/ExpenseContext";

export default function AddExpense() {
  const { addHabit } = useContext(ExpenseContext);
  const navigate = useNavigate();
  const nameInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    frequency: "Hằng ngày",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  // README 4.3: validate tên bắt buộc trước khi lưu.
  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = "Bat buoc nhap ten thoi quen ";
    if (!formData.frequency.trim()) next.frequency = "Bat buoc nhap tan suat ";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    // README 4.3: submit hợp lệ thì thêm thói quen rồi quay về dashboard.
    addHabit({
      name: formData.name.trim(),
      frequency: formData.frequency,
    });
    navigate("/");
  };

  const inputClassName =
    "mt-2 w-full rounded-2xl border bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400";
  const errorInputClassName = "border-rose-500/80 focus:border-rose-400";
  const normalInputClassName = "border-white/10";

  return (
    <main className="min-h-screen px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300/80">
              Habit Tracker
            </p>
            <h1 className="mt-3 text-3xl font-bold text-white">
              Thêm thói quen
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Nhập tên, chọn tần suất và lưu thói quen mới vào dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="text-sm font-medium text-slate-200"
              >
                Tên thói quen
              </label>
              <input
                ref={nameInputRef}
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className={`${inputClassName} ${errors.name ? errorInputClassName : normalInputClassName}`}
                placeholder="Nhập tên thói quen"
              />
              {errors.name && (
                <p className="mt-2 text-sm text-rose-400">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="frequency"
                className="text-sm font-medium text-slate-200"
              >
                Tần suất
              </label>
              <select
                id="frequency"
                name="frequency"
                value={formData.frequency}
                onChange={handleChange}
                className={`${inputClassName} ${normalInputClassName}`}
              >
                <option value="Hằng ngày">Hằng ngày</option>
                <option value="Hằng tuần">Hằng tuần</option>
                <option value="Cuối tuần">Cuối tuần</option>
              </select>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Lưu thói quen
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
