import { useState } from "react";
import { load, save } from "./storage";
import { validateRegister, findUser } from "./validation";


const SEED_USERS = [
  { id: 1, name: "Администратор", email: "admin@mail.ru", password: "admin123", role: "admin", about: "Владелец портфолио" },
  { id: 2, name: "Анна Иванова", email: "anna@mail.ru", password: "123456", role: "user", about: "Заказчик" }
];
const SEED_SERVICES = [
  { id: 1, title: "Дизайн лендинга", description: "Макет одностраничного сайта в Figma с адаптивной версткой.", price: 15000, userId: 2 },
  { id: 2, title: "Вёрстка на React", description: "Перенос макета в компоненты React, адаптив, анимации.", price: 25000, userId: null },
  { id: 3, title: "Поддержка сайта", description: "Обновление контента и мелкие правки в течение месяца.", price: 5000, userId: null }
];

function Card({ s, owner }) {
  return (
    <div className="card">
      <h3>{s.title}</h3>
      <p style={{ color: "var(--muted)" }}>{s.description}</p>
      <span className="price">{Number(s.price).toLocaleString("ru-RU")} ₽</span>
      {owner && <div className="sub" style={{ margin: "8px 0 0" }}>Заказчик: {owner}</div>}
    </div>
  );
}

function Services({ services, users, me }) {
  const [q, setQ] = useState("");
  const list = services.filter(s => (s.title + s.description).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <h1>Услуги</h1>
      <p className="sub">Каталог доступен всем посетителям.</p>
      <p><input placeholder="Поиск по услугам…" value={q} onChange={e => setQ(e.target.value)} /></p>
      <div className="grid">
        {list.map(s => <Card key={s.id} s={s} owner={me?.role === "admin" ? users.find(u => u.id === s.userId)?.name : null} />)}
      </div>
      {!list.length && <p className="sub">Ничего не найдено.</p>}
    </>
  );
}

function Auth({ mode, users, setUsers, onLogin, go }) {
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = e => {
    e.preventDefault();
    const email = f.email.trim().toLowerCase();
    if (mode === "login") {
      const u = findUser(users, email, f.password);
      if (!u) return setErr("Неверный email или пароль");
      onLogin(u);
    } else {
      const v = validateRegister({ ...f, email }, users);
      if (v) return setErr(v);
      const u = { id: Date.now(), name: f.name.trim(), email, password: f.password, role: "user", about: "" };
      setUsers([...users, u]);
      onLogin(u);
    }
  };
  return (
    <>
      <h1>{mode === "login" ? "Вход" : "Регистрация"}</h1>
      <form onSubmit={submit}>
        {mode === "register" && <label>Имя<input value={f.name} onChange={set("name")} /></label>}
        <label>Email<input type="email" value={f.email} onChange={set("email")} /></label>
        <label>Пароль<input type="password" value={f.password} onChange={set("password")} /></label>
        {err && <div className="err">{err}</div>}
        <button className="primary">{mode === "login" ? "Войти" : "Создать аккаунт"}</button>
        <button type="button" onClick={() => go(mode === "login" ? "register" : "login")}>
          {mode === "login" ? "Нет аккаунта? Регистрация" : "Уже есть аккаунт? Вход"}
        </button>
      </form>
    </>
  );
}

function Profile({ me, users, setUsers }) {
  const [f, setF] = useState({ name: me.name, email: me.email, about: me.about || "", password: "" });
  const [msg, setMsg] = useState("");
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = e => {
    e.preventDefault();
    const email = f.email.trim().toLowerCase();
    if (users.some(u => u.email === email && u.id !== me.id)) return setMsg("err:Email уже занят");
    if (f.password && f.password.length < 6) return setMsg("err:Пароль — минимум 6 символов");
    setUsers(users.map(u => u.id === me.id ? { ...u, name: f.name.trim(), email, about: f.about, password: f.password || u.password } : u));
    setF({ ...f, password: "" });
    setMsg("ok:Данные сохранены");
  };
  return (
    <>
      <h1>Мой профиль</h1>
      <p className="sub">Роль: {me.role === "admin" ? "администратор" : "пользователь"}</p>
      <form onSubmit={submit}>
        <label>Имя<input value={f.name} onChange={set("name")} required /></label>
        <label>Email<input type="email" value={f.email} onChange={set("email")} required /></label>
        <label>О себе<textarea rows="3" value={f.about} onChange={set("about")} /></label>
        <label>Новый пароль (необязательно)<input type="password" value={f.password} onChange={set("password")} /></label>
        {msg && <div className={msg.startsWith("ok") ? "ok" : "err"}>{msg.slice(msg.indexOf(":") + 1)}</div>}
        <button className="primary">Сохранить</button>
      </form>
    </>
  );
}

function MyServices({ me, services }) {
  const mine = services.filter(s => s.userId === me.id);
  return (
    <>
      <h1>Мои услуги</h1>
      <p className="sub">Услуги, оформленные для вас.</p>
      <div className="grid">{mine.map(s => <Card key={s.id} s={s} />)}</div>
      {!mine.length && <p className="sub">Пока нет услуг. Обратитесь к администратору.</p>}
    </>
  );
}

function Admin({ me, users, setUsers, services, setServices }) {
  const [n, setN] = useState({ title: "", description: "", price: "", userId: "" });
  const upd = (id, patch) => setUsers(users.map(u => u.id === id ? { ...u, ...patch } : u));
  const del = id => {
    if (id === me.id) return alert("Нельзя удалить себя");
    if (!confirm("Удалить пользователя?")) return;
    setUsers(users.filter(u => u.id !== id));
    setServices(services.map(s => s.userId === id ? { ...s, userId: null } : s));
  };
  const add = e => {
    e.preventDefault();
    setServices([...services, { id: Date.now(), title: n.title.trim(), description: n.description.trim(), price: Number(n.price), userId: n.userId ? Number(n.userId) : null }]);
    setN({ title: "", description: "", price: "", userId: "" });
  };
  const delService = id => setServices(services.filter(s => s.id !== id));
  return (
    <>
      <h1>Админ-панель</h1>
      <p className="sub">Редактирование пользователей и добавление услуг.</p>
      <div className="two">
        <div>
          <h3>Новая услуга</h3>
          <form onSubmit={add}>
            <label>Название<input value={n.title} onChange={e => setN({ ...n, title: e.target.value })} required /></label>
            <label>Описание<textarea rows="3" value={n.description} onChange={e => setN({ ...n, description: e.target.value })} required /></label>
            <label>Цена, ₽<input type="number" min="0" value={n.price} onChange={e => setN({ ...n, price: e.target.value })} required /></label>
            <label>Для пользователя
              <select value={n.userId} onChange={e => setN({ ...n, userId: e.target.value })}>
                <option value="">— общая услуга —</option>
                {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </label>
            <button className="primary">Добавить</button>
          </form>
        </div>
        <div>
          <h3>Все услуги ({services.length})</h3>
          {services.map(s => (
            <div key={s.id} className="row" style={{ justifyContent: "space-between", marginBottom: 6 }}>
              <span>{s.title}</span>
              <button className="danger" onClick={() => delService(s.id)}>Удалить</button>
            </div>
          ))}
        </div>
      </div>
      <h3 style={{ marginTop: 28 }}>Пользователи</h3>
      <div className="card scroll">
        <table>
          <thead><tr><th>Имя</th><th>Email</th><th>Роль</th><th></th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td><input value={u.name} onChange={e => upd(u.id, { name: e.target.value })} /></td>
                <td><input value={u.email} onChange={e => upd(u.id, { email: e.target.value })} /></td>
                <td>
                  <select value={u.role} onChange={e => upd(u.id, { role: e.target.value })}>
                    <option value="user">пользователь</option><option value="admin">админ</option>
                  </select>
                </td>
                <td><button className="danger" onClick={() => del(u.id)}>Удалить</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function App() {
  const [users, setUsersS] = useState(() => load("pf_users", SEED_USERS));
  const [services, setServicesS] = useState(() => load("pf_services", SEED_SERVICES));
  const [meId, setMeId] = useState(() => load("pf_session", null));
  const [page, setPage] = useState("services");
  const setUsers = v => { setUsersS(v); save("pf_users", v); };
  const setServices = v => { setServicesS(v); save("pf_services", v); };
  const me = users.find(u => u.id === meId) || null;
  const login = u => { setMeId(u.id); save("pf_session", u.id); setPage("services"); };
  const logout = () => { setMeId(null); save("pf_session", null); setPage("services"); };

  const tabs = [["services", "Услуги"]];
  if (!me) tabs.push(["login", "Вход"], ["register", "Регистрация"]);
  else {
    tabs.push(["my", "Мои услуги"], ["profile", "Профиль"]);
    if (me.role === "admin") tabs.push(["admin", "Админ"]);
  }
  const cur = tabs.some(t => t[0] === page) ? page : "services";

  return (
    <>
      <header>
        <div className="bar">
          <div className="logo">◆ Портфолио</div>
          <nav>
            {tabs.map(([k, t]) => <button key={k} className={cur === k ? "on" : ""} onClick={() => setPage(k)}>{t}</button>)}
            {me && <button onClick={logout}>Выйти ({me.name.split(" ")[0]})</button>}
          </nav>
        </div>
      </header>
      <main>
        {cur === "services" && <Services services={services} users={users} me={me} />}
        {(cur === "login" || cur === "register") && <Auth mode={cur} users={users} setUsers={setUsers} onLogin={login} go={setPage} />}
        {cur === "my" && <MyServices me={me} services={services} />}
        {cur === "profile" && <Profile key={me.id} me={me} users={users} setUsers={setUsers} />}
        {cur === "admin" && <Admin me={me} users={users} setUsers={setUsers} services={services} setServices={setServices} />}
        {!me && cur === "login" && <p className="sub" style={{ marginTop: 16 }}>Демо-админ: admin@mail.ru / admin123</p>}
      </main>
    </>
  );
}

export default App;
