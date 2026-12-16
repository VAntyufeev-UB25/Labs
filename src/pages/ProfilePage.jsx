import { useState } from "react";
import { useApp, useGo } from "../context/AppContext";

export default function ProfilePage() {
  const { me, users, setUsers, notify } = useApp();
  const [f, setF] = useState({ name: me.name, email: me.email, about: me.about || "", password: "" });
  const [err, setErr] = useState("");
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = e => {
    e.preventDefault();
    const email = f.email.trim().toLowerCase();
    if (users.some(u => u.email === email && u.id !== me.id)) return setErr("Email уже занят");
    if (f.password && f.password.length < 6) return setErr("Пароль — минимум 6 символов");
    setUsers(users.map(u => (u.id === me.id ? { ...u, name: f.name.trim(), email, about: f.about, password: f.password || u.password } : u)));
    setErr(""); setF({ ...f, password: "" }); notify("Данные сохранены");
  };
  return (
    <div className="card" style={{ maxWidth: 520 }}>
      <div className="row"><div className="avatar">{me.name[0]}</div><div><h2>{me.name}</h2><span className="badge">{me.role === "admin" ? "администратор" : "пользователь"}</span></div></div>
      <form onSubmit={submit} style={{ marginTop: 14 }}>
        <label>Имя<input value={f.name} onChange={set("name")} required /></label>
        <label>Email<input type="email" value={f.email} onChange={set("email")} required /></label>
        <label>О себе<textarea rows="3" value={f.about} onChange={set("about")} /></label>
        <label>Новый пароль (необязательно)<input type="password" value={f.password} onChange={set("password")} /></label>
        {err && <div className="err">{err}</div>}
        <button className="p">Сохранить</button>
      </form>
    </div>
  );
}
