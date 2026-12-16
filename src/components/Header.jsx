import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Header() {
  const { me, theme, setTheme, logout } = useApp();
  const tabs = [["services", "Услуги"]];
  if (!me) tabs.push(["login", "Вход"], ["register", "Регистрация"]);
  else {
    tabs.push(["my", "Мои услуги"], ["profile", "Профиль"]);
    if (me.role === "admin") tabs.push(["admin", "Админ"]);
  }
  return (
    <header>
      <div className="bar">
        <div className="logo"><span className="logo-mark">П.</span> Портфолио</div>
        <nav>
          {tabs.map(([k, t]) => (
            <NavLink key={k} to={"/" + k} className={({ isActive }) => "btn" + (isActive ? " on" : "")}>{t}</NavLink>
          ))}
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} title="Тема">{theme === "dark" ? "☀️" : "🌙"}</button>
          {me && <button onClick={logout}>Выйти ({me.name.split(" ")[0]})</button>}
        </nav>
      </div>
    </header>
  );
}
