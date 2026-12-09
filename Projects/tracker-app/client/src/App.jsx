import React, { useState, useEffect } from 'react';

const API = '/api/habits';
function dateKey(d) {
  return d.toISOString().slice(0, 10);
}

async function fetchAll() {
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error('Failed to load habits');
    setHabits(await res.json());
  } catch (err) {
    alert('Failed to load habits');
  }
}

export default function App() {
  const [habits, setHabits] = useState([]);
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    fetchAll();
  }, []);

  const filtered = habits.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase()) || !search
  );

  // Count total "done" entries across all habits' checkins
  const getTotalDone = async (id) => {
    let count = 0;
    const idx = habits.findIndex(h => h.id === id);
    if (idx !== -1 && habits[idx].checkins && Object.keys(habits[idx].checkins).length > 0) {
      for (const [date, c] of Object.entries(habits[idx].checkins)) {
        if (c.done) count++;
      }
    }
    return count;
  };

  const toggleToday = async (id) => {
    const todayKey = dateKey(new Date());
    const res = await fetch(`http://localhost:5000/api/habits/${id}/today?date=${todayKey}`, { method: 'PATCH' });
    if (res.ok) handleFetch();
  };

  const deleteHabit = async (id) => {
    await fetch(`http://localhost:5000/api/habits/${id}`, { method: 'DELETE' });
    handleFetch();
  };

  const handleFetch = async () => {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error('Failed to load habits');
      setHabits(await res.json());
    } catch (err) {
      console.error(err);
      alert('Failed to load habits');
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Habits</h1>
        <input
          type="text"
          placeholder="Search habits..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border rounded px-3 py-2 w-72"
        />
      </header>

      {/* Sidebar */}
      <aside className="w-64 space-y-4">
        <button onClick={handleFetch} className="w-full text-left px-4 py-3 border rounded bg-card hover:bg-accent transition">
          Refresh
        </button>
        <ul className="space-y-2">
          {filtered.map((h) => (
            <li key={h.id} className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-gray-50 transition">
              <input
                type="text"
                placeholder="Find habit..."
                value={h.name}
                onChange={e => setSearch(e.target.value)}
                className="border rounded px-2 py-1 w-44"
              />
              <span className="font-medium">{h.name}</span>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="mt-8">
        {activeId ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">{habits.find(h => h.id === activeId)?.name || 'No habit selected'}</h2>
              <button onClick={() => setActiveId(null)} className="text-gray-500 hover:text-red-500">
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {habits.map((h) => (
                <HabitRow key={h.id} habit={h} id={h.id} onToggleToday={() => toggleToday(h.id)} onDelete={deleteHabit} />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((h) => (
              <HabitRow key={h.id} habit={h} id={h.id} onToggleToday={() => toggleToday(h.id)} onDelete={deleteHabit} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

// HabitRow component
function HabitRow({ habit, id, onToggleToday, onDelete }) {
  const [totalDone, setTotalDone] = useState(0);
  const [lastDate, setLastDate] = useState(todayKey);

  useEffect(() => {
    getTotalDone(id);
  }, [id]);

  const toggleToday = async () => {
    await toggleToday(id);
  };

  return (
    <div className="bg-card rounded-xl shadow-sm p-5 border border-gray-100">
      <div className="flex justify-between items-start mb-3">
        <h2 className="font-medium">{habit.name}</h2>
        <button onClick={onDelete} className="text-red-500 text-sm">✕</button>
      </div>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm font-medium">Days done:</span>
        <span className="text-green-600">{totalDone}</span>
      </div>
      <div className="flex gap-2">
        <button onClick={toggleToday} className="px-3 py-1.5 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">
          Today
        </button>
        <button onClick={() => setLastDate(lastDate === TODAY_KEY ? '' : lastDate)} className="px-3 py-1.5 border rounded hover:bg-gray-50 transition">
          Last
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mt-3">
        Mo Tu We Th Fr Sa Su
      </div>
      <div className="grid grid-cols-7 gap-1">
        {[...Array(7)].map((_, i) => (
          <button
            key={i}
            onClick={() => toggleToday(id)}
            className={`w-8 h-8 rounded text-sm transition-colors ${
              habit.checkins &&
              habit.checkins[Object.keys(habit.checkins).length - 1] !== undefined
                ? habit.checkins[Object.keys(habit.checkins).length - 1]
                  ? (habit.checkins[Object.keys(habit.checkins).length - 1]?.done ? 'bg-accent text-white' : 'bg-transparent')
                  : 'bg-gray-100'
                : 'bg-gray-100'
            }`}
            >
              {''}
            </button>
        ))}
      </div>
    </div>
  );
}
