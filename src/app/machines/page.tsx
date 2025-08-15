'use client';

import { useState, useEffect } from 'react';

export default function MachinesPage() {
  const [machines, setMachines] = useState<any[]>([]);
  const [form, setForm] = useState({ model: '', serialNo: '' });
  const [editId, setEditId] = useState<number | null>(null);

  // Lấy danh sách machines
  const fetchMachines = async () => {
    const res = await fetch('/api/machines');
    const data = await res.json();
    setMachines(data);
  };

  useEffect(() => {
    fetchMachines();
  }, []);

  // Thêm máy mới
  const createMachine = async () => {
    if (!form.model || !form.serialNo) return;
    await fetch('/api/machines', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setForm({ model: '', serialNo: '' });
    fetchMachines();
  };

  // Xóa máy
  const deleteMachine = async (id: number) => {
    await fetch(`/api/machines/${id}`, { method: 'DELETE' });
    fetchMachines();
  };

  // Cập nhật máy
  const updateMachine = async (id: number) => {
    if (!form.model || !form.serialNo) return;
    await fetch(`/api/machines/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setEditId(null);
    setForm({ model: '', serialNo: '' });
    fetchMachines();
  };

  // Bắt đầu sửa máy
  const startEdit = (machine: any) => {
    setEditId(machine.id);
    setForm({ model: machine.model, serialNo: machine.serialNo });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Machines</h1>

      {/* Form thêm mới hoặc update */}
      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Model"
          value={form.model}
          onChange={e => setForm({ ...form, model: e.target.value })}
          style={{ marginRight: 10 }}
        />
        <input
          placeholder="Serial No"
          value={form.serialNo}
          onChange={e => setForm({ ...form, serialNo: e.target.value })}
          style={{ marginRight: 10 }}
        />
        {editId ? (
          <>
            <button onClick={() => updateMachine(editId)}>Save</button>
            <button onClick={() => { setEditId(null); setForm({ model: '', serialNo: '' }) }} style={{ marginLeft: 5 }}>Cancel</button>
          </>
        ) : (
          <button onClick={createMachine}>Add</button>
        )}
      </div>

      {/* Danh sách machines */}
      <ul>
        {machines.map(m => (
          <li key={m.id} style={{ marginBottom: 10 }}>
            {editId === m.id ? null : (
              <>
                {m.model} - {m.serialNo}{' '}
                <button onClick={() => startEdit(m)} style={{ marginLeft: 10 }}>Edit</button>
                <button onClick={() => deleteMachine(m.id)} style={{ marginLeft: 5 }}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
