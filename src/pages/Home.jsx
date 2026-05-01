import { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import ExpenseItem from "../components/ExpenseItem";
import { ExpenseContext } from "../context/ExpenseContext";

export default function Home() {
  const { habits, toggleHabitComplete } = useContext(ExpenseContext);

  const summary = useMemo(() => {
    const totalHabits = habits.length;
    const completedHabits = habits.filter((habit) => habit.completed).length;
    const totalStreak = habits.reduce((sum, habit) => sum + habit.streak, 0);

    return {
      totalHabits,
      completedHabits,
      totalStreak,
      completionRate:
        totalHabits === 0
          ? 0
          : Math.round((completedHabits / totalHabits) * 100),
    };
  }, [habits]);

  // README 4.2: sắp xếp để danh sách gọn hơn trước khi map ra ExpenseItem.
  const sortedHabits = useMemo(
    () => [...habits].sort((a, b) => Number(a.completed) - Number(b.completed)),
    [habits],
  );

  return (
    <main className="min-h-screen px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur">
          <div className="flex flex-col gap-6 border-b border-white/10 p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300/80">
                Habit Tracker
              </p>
              <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                Bảng theo dõi thói quen
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                Theo dõi tần suất, streak và mức độ hoàn thành của từng thói
                quen trong một dashboard gọn, rõ.
              </p>
            </div>
            <Link
              to="/add"
              className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              Thêm thói quen
            </Link>
          </div>

          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr]">
            <aside className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <article className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
                  <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                    Tổng thói quen
                  </p>
                  <p className="mt-3 text-4xl font-black text-white">
                    {summary.totalHabits}
                  </p>
                </article>
                <article className="rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-5">
                  <p className="text-sm uppercase tracking-[0.25em] text-emerald-200/80">
                    Đã hoàn thành
                  </p>
                  <p className="mt-3 text-4xl font-black text-emerald-300">
                    {summary.completedHabits}
                  </p>
                </article>
                <article className="rounded-3xl border border-sky-400/20 bg-sky-400/10 p-5">
                  <p className="text-sm uppercase tracking-[0.25em] text-sky-200/80">
                    Tổng streak
                  </p>
                  <p className="mt-3 text-4xl font-black text-sky-300">
                    {summary.totalStreak}
                  </p>
                </article>
                <article className="rounded-3xl border border-amber-400/20 bg-amber-400/10 p-5">
                  <p className="text-sm uppercase tracking-[0.25em] text-amber-200/80">
                    Tỷ lệ hoàn thành
                  </p>
                  <p className="mt-3 text-4xl font-black text-amber-300">
                    {summary.completionRate}%
                  </p>
                </article>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-950/55 p-5">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Tiến độ dashboard</span>
                  <span>{summary.completionRate}%</span>
                </div>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-300 to-sky-400"
                    style={{
                      width: `${summary.completionRate}%`,
                    }}
                  />
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  Dashboard này gom tổng số thói quen, streak và tiến độ để
                  giống một bảng điều khiển thật.
                </p>
              </div>
            </aside>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">
                  Danh sách thói quen
                </h2>
                <span className="rounded-full border border-white/10 bg-slate-900/60 px-3 py-1 text-sm text-slate-300">
                  {summary.totalHabits} mục
                </span>
              </div>

              <div className="space-y-4">
                {sortedHabits.length > 0 ? (
                  // README 4.2: render mỗi thói quen qua ExpenseItem.
                  sortedHabits.map((habit) => (
                    <ExpenseItem
                      key={habit.id}
                      habit={habit}
                      onToggle={toggleHabitComplete}
                    />
                  ))
                ) : (
                  <div className="rounded-2xl border border-dashed border-white/15 bg-slate-900/40 p-8 text-center text-slate-400">
                    Chưa có thói quen nào.
                  </div>
                )}
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
