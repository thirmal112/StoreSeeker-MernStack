import React, { useState } from 'react';

const Planner = ({ mallId }) => {
    const [tasks, setTasks] = useState([
        { id: 1, text: 'Visit Apple Store related to Repair', time: '14:00', done: false },
        { id: 2, text: 'Lunch at Food Court', time: '13:00', done: false }
    ]);
    const [newTask, setNewTask] = useState('');

    const addTask = () => {
        if (newTask) {
            setTasks([...tasks, { id: Date.now(), text: newTask, time: '10:00', done: false }]);
            setNewTask('');
        }
    };

    return (
        <div className="fade-in" style={{ padding: 20, maxWidth: 600, margin: '0 auto' }}>
            <h2>📅 Shopping Planner</h2>

            <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                <input
                    type="text"
                    value={newTask}
                    onChange={e => setNewTask(e.target.value)}
                    placeholder="Add new plan item..."
                    style={{ flex: 1, padding: 10, borderRadius: 5, border: '1px solid #ddd' }}
                />
                <button className="btn-explore" onClick={addTask} style={{ width: 'auto' }}>Add</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {tasks.map(task => (
                    <div key={task.id} style={{
                        background: 'white', padding: 15, borderRadius: 10, boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                        display: 'flex', alignItems: 'center', gap: 10, opacity: task.done ? 0.6 : 1
                    }}>
                        <input type="checkbox" checked={task.done} onChange={() => {
                            setTasks(tasks.map(t => t.id === task.id ? { ...t, done: !t.done } : t))
                        }} />
                        <div style={{ flex: 1 }}>
                            <p style={{ margin: 0, fontWeight: 'bold', textDecoration: task.done ? 'line-through' : 'none' }}>{task.text}</p>
                            <small style={{ color: '#888' }}>⏰ {task.time}</small>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Planner;
