import { useState } from "react";
import { useApp, useGo } from "../context/AppContext";
import { CATS, STATUSES, rub, stats } from "../logic";

export default function AdminPage() {
  const { me, users, setUsers, services, setServices, orders, setOrders, notify } = useApp();
  const [tab, setTab] = useState("stats");
  const blank = { title: "", description: "", price: "", category: CATS[0], userId: "" };
  const [n, setN] = useState(blank);
  const [edit, setEdit] = useState(null);
  const st = stats(users, services, orders);
  const upd = (id, p) => setUsers(users.map(u => (u.id === id ? { ...u, ...p } : u)));
  const delUser = id => {
    if (id === me.id) return notify("Нельзя удалить себя");
    if (!confirm("Удалить пользователя?")) return;
    setUsers(users.filter(u => u.id !== id));
    setServices(services.map(s => (s.userId === id ? { ...s, userId: null } : s)));
    setOrders(orders.filter(o => o.userId !== id));
  };
  const saveService = e => {
    e.preventDefault();
    const s = { ...n, title: n.title.trim(), description: n.description.trim(), price: Number(n.price), userId: n.userId ? Number(n.userId) : null };
    setServices(edit ? services.map(x => (x.id === edit ? { ...x, ...s } : x)) : [...services, { ...s, id: Date.now() }]);
    notify(edit ? "Услуга обновлена" : "Услуга добавлена");
    setN(blank); setEdit(null);
  };
  const delService = id => { setServices(services.filter(s => s.id !== id)); setOrders(orders.filter(o => o.serviceId !== id)); };
  const max = Math.max(1, ...st.byStatus.map(b => b.count));
  return (
    <>
      <h1>Админ-панель</h1>
      <div className="row" style={{ margin: "10px 0 18px" }}>
        {[["stats", "Обзор"], ["services", "Услуги"], ["users", "Пользователи"], ["orders", "Заказы"]].map(([k, t]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{t}</button>)}
      </div>
      {tab === "stats" && (
        <>
          <div className="stats">
            {[["Пользователи", st.users], ["Услуги", st.services], ["Заказы", st.orders], ["Выручка", rub(st.revenue)]].map(([t, v]) => <div className="stat" key={t}><span className="muted">{t}</span><b>{v}</b></div>)}
          </div>
          <div className="card"><h3>Заказы по статусам</h3>
            {st.byStatus.map(b => <div key={b.status} style={{ margin: "10px 0" }}><div className="row" style={{ justifyContent: "space-between" }}><span>{b.status}</span><b>{b.count}</b></div><div className="bar-line" style={{ width: (b.count / max) * 100 + "%" }} /></div>)}
          </div>
        </>
      )}
      {tab === "services" && (
        <div className="two">
          <form onSubmit={saveService}>
            <h3>{edit ? "Редактирование услуги" : "Новая услуга"}</h3>
            <label>Название<input value={n.title} onChange={e => setN({ ...n, title: e.target.value })} required /></label>
            <label>Описание<textarea rows="3" value={n.description} onChange={e => setN({ ...n, description: e.target.value })} required /></label>
            <label>Цена, ₽<input type="number" min="0" value={n.price} onChange={e => setN({ ...n, price: e.target.value })} required /></label>
            <label>Категория<select value={n.category} onChange={e => setN({ ...n, category: e.target.value })}>{CATS.map(c => <option key={c}>{c}</option>)}</select></label>
            <label>Для пользователя<select value={n.userId} onChange={e => setN({ ...n, userId: e.target.value })}><option value="">— общая услуга —</option>{users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}</select></label>
            <div className="row"><button className="p">{edit ? "Сохранить" : "Добавить"}</button>{edit && <button type="button" onClick={() => { setEdit(null); setN(blank); }}>Отмена</button>}</div>
          </form>
          <div>
            <h3>Все услуги ({services.length})</h3>
            {services.map(s => (
              <div key={s.id} className="row" style={{ justifyContent: "space-between", marginBottom: 6 }}>
                <span>{s.category} · {s.title}</span>
                <span className="row"><button onClick={() => { setEdit(s.id); setN({ ...s, price: String(s.price), userId: s.userId || "" }); }}>✎</button><button className="danger" onClick={() => delService(s.id)}>✕</button></span>
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === "users" && (
        <div className="card scroll"><table>
          <thead><tr><th>Имя</th><th>Email</th><th>Роль</th><th></th></tr></thead>
          <tbody>{users.map(u => (
            <tr key={u.id}>
              <td><input value={u.name} onChange={e => upd(u.id, { name: e.target.value })} /></td>
              <td><input value={u.email} onChange={e => upd(u.id, { email: e.target.value })} /></td>
              <td><select value={u.role} onChange={e => upd(u.id, { role: e.target.value })}><option value="user">пользователь</option><option value="admin">админ</option></select></td>
              <td><button className="danger" onClick={() => delUser(u.id)}>Удалить</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      )}
      {tab === "orders" && (
        <div className="card scroll"><table>
          <thead><tr><th>Заказчик</th><th>Услуга</th><th>Дата</th><th>Статус</th></tr></thead>
          <tbody>{orders.map(o => (
            <tr key={o.id}>
              <td>{users.find(u => u.id === o.userId)?.name}</td>
              <td>{services.find(s => s.id === o.serviceId)?.title}</td>
              <td>{o.date}</td>
              <td><select value={o.status} onChange={e => setOrders(orders.map(x => (x.id === o.id ? { ...x, status: e.target.value } : x)))}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></td>
            </tr>
          ))}</tbody>
        </table>{!orders.length && <p className="muted">Заказов нет.</p>}</div>
      )}
    </>
  );
}
