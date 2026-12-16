import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { load, save } from "../storage";
import { USERS, SERVICES, ORDERS } from "../data/seed";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
export const useGo = () => {
  const navigate = useNavigate();
  return p => { navigate("/" + p); window.scrollTo(0, 0); };
};

export function AppProvider({ children }) {
  const go = useGo();
  const [users, setU] = useState(() => load("pf_users", USERS));
  const [services, setS] = useState(() => load("pf_services2", SERVICES));
  const [orders, setO] = useState(() => load("pf_orders", ORDERS));
  const [meId, setMeId] = useState(() => load("pf_session", null));
  const [theme, setTheme] = useState(() => load("pf_theme", "light"));
  const [toast, setToast] = useState("");
  const setUsers = v => { setU(v); save("pf_users", v); };
  const setServices = v => { setS(v); save("pf_services2", v); };
  const setOrders = v => { setO(v); save("pf_orders", v); };
  const me = users.find(u => u.id === meId) || null;
  const notify = m => { setToast(m); setTimeout(() => setToast(""), 2200); };
  useEffect(() => { document.documentElement.dataset.theme = theme; save("pf_theme", theme); }, [theme]);
  const login = u => { setMeId(u.id); save("pf_session", u.id); notify("Добро пожаловать, " + u.name.split(" ")[0] + "!"); go("services"); };
  const logout = () => { setMeId(null); save("pf_session", null); go("services"); };
  const order = s => {
    if (!me) { notify("Войдите, чтобы заказать"); return go("login"); }
    setOrders([...orders, { id: Date.now(), serviceId: s.id, userId: me.id, status: "Новая", date: new Date().toISOString().slice(0, 10) }]);
    notify("Заказ оформлен!");
  };
  return (
    <Ctx.Provider value={{ users, setUsers, services, setServices, orders, setOrders, me, theme, setTheme, toast, notify, login, logout, order }}>
      {children}
    </Ctx.Provider>
  );
}
