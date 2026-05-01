import React from "react";

function ExpenseItem({ habit, onToggle }) {
    const statusClasses = habit.completed
        ? "border-emerald-400/30 bg-emerald-400/12 text-emerald-200"
        : "border-sky-400/20 bg-sky-400/10 text-sky-200";

    return (
        <article className="rounded-2xl border bg-slate-950/70 p-4 shadow-lg shadow-black/20">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-lg font-semibold text-white">
                        {habit.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                        Tần suất: {habit.frequency}
                    </p>
                </div>
                <div
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusClasses}`}
                >
                    {habit.completed ? "Đã hoàn thành" : "Chưa xong"}
                </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200">
                    Streak {habit.streak} ngày
                </span>
                <button
                    type="button"
                    onClick={() => onToggle(habit.id)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${habit.completed ? "bg-white/10 text-slate-200 hover:bg-white/15" : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"}`}
                >
                    {habit.completed ? "Bỏ đánh dấu" : "Đánh dấu hoàn thành"}
                </button>
            </div>
        </article>
    );
}

export default React.memo(ExpenseItem);
