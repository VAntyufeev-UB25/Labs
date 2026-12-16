import { useApp, useGo } from "../context/AppContext";
import Card from "../components/Card";

export default function MyServicesPage() {
  const { me, services, orders, setOrders, notify } = useApp();
  const mine = services.filter(s => s.userId === me.id);
  const my = orders.filter(o => o.userId === me.id);
  return (
    <>
      <h1>Мои услуги</h1>
      <div className="grid">{mine.map(s => <Card key={s.id} s={s} />)}</div>
      {!mine.length && <p className="muted">Администратор пока не назначил вам услуг.</p>}
      <h2 style={{ marginTop: 28 }}>Мои заказы</h2>
      <div className="grid">
        {my.map(o => {
          const s = services.find(x => x.id === o.serviceId);
          return s && (
            <Card key={o.id} s={s} extra={
              <div className="row" style={{ marginTop: 10, justifyContent: "space-between" }}>
                <span className={"badge b-" + o.status}>{o.status}</span><span className="muted">{o.date}</span>
                {o.status === "Новая" && <button className="danger" onClick={() => { setOrders(orders.filter(x => x.id !== o.id)); notify("Заказ отменён"); }}>Отменить</button>}
              </div>
            } />
          );
        })}
      </div>
      {!my.length && <p className="muted">Заказов пока нет. Откройте услугу в каталоге и нажмите «Заказать».</p>}
    </>
  );
}
