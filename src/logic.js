export const CATS = ["Дизайн", "Разработка", "Поддержка"];
export const STATUSES = ["Новая", "В работе", "Готово"];
export const filterServices = (list, { q = "", category = "Все", sort = "" } = {}) => {
  const s = q.trim().toLowerCase();
  let r = list.filter(x => (category === "Все" || x.category === category) && (x.title + " " + x.description).toLowerCase().includes(s));
  if (sort === "asc") r = [...r].sort((a, b) => a.price - b.price);
  if (sort === "desc") r = [...r].sort((a, b) => b.price - a.price);
  return r;
};
export const stats = (users, services, orders) => ({
  users: users.length, services: services.length, orders: orders.length,
  revenue: orders.filter(o => o.status === "Готово").reduce((s, o) => s + (services.find(x => x.id === o.serviceId)?.price || 0), 0),
  byStatus: STATUSES.map(status => ({ status, count: orders.filter(o => o.status === status).length })),
});
export const rub = n => Number(n).toLocaleString("ru-RU") + " ₽";
