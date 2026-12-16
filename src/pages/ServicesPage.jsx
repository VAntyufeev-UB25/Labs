import { useState } from "react";
import { useApp, useGo } from "../context/AppContext";
import Card from "../components/Card";
import { CATS, filterServices } from "../logic";

export default function ServicesPage() {
  const { services, me, order: onOrder } = useApp();
  const go = useGo();
  const [f, setF] = useState({ q: "", category: "Все", sort: "" });
  const [sel, setSel] = useState(null);
  const list = filterServices(services, f);
  return (
    <>
      {!me && (
        <section className="hero">
          <h1>Дизайн и разработка под ключ</h1>
          <p className="muted">Выберите услугу, оформите заказ и следите за статусом в личном кабинете.</p>
          <div className="row"><button className="p" onClick={() => go("register")}>Начать</button><button onClick={() => go("login")}>Войти</button></div>
        </section>
      )}
      <h2>Услуги</h2>
      <div className="row" style={{ marginBottom: 14 }}>
        {["Все", ...CATS].map(c => <button key={c} className={"chip" + (f.category === c ? " on" : "")} onClick={() => setF({ ...f, category: c })}>{c}</button>)}
        <input style={{ flex: "1 1 160px", width: "auto" }} placeholder="Поиск…" value={f.q} onChange={e => setF({ ...f, q: e.target.value })} />
        <select style={{ width: "auto" }} value={f.sort} onChange={e => setF({ ...f, sort: e.target.value })}>
          <option value="">Без сортировки</option><option value="asc">Сначала дешёвые</option><option value="desc">Сначала дорогие</option>
        </select>
      </div>
      <div className="grid">{list.map(s => <Card key={s.id} s={s} onClick={() => setSel(s)} />)}</div>
      {!list.length && <p className="muted">Ничего не найдено.</p>}
      {sel && (
        <div className="modal" onClick={() => setSel(null)}>
          <div className="card" onClick={e => e.stopPropagation()}>
            <Card s={sel} />
            <div className="row" style={{ marginTop: 14 }}>
              <button className="p" onClick={() => { onOrder(sel); setSel(null); }}>Заказать</button>
              <button onClick={() => setSel(null)}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
