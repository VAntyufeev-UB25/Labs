import { rub } from "../logic";

export default function Card({ s, onClick, extra }) {
  return (
    <div className={"card" + (onClick ? " click" : "")} onClick={onClick}>
      <div className="service-kicker">{s.category} <span>—</span> УСЛУГИ</div>
      <h3>{s.title}</h3>
      <p className="muted">{s.description}</p>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <span className="price">{rub(s.price)}</span><span className="badge">{s.category}</span>
      </div>
      {extra}
    </div>
  );
}
