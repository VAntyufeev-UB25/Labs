import { filterServices, stats } from "../src/logic";
const sv = [
  { id: 1, title: "Лендинг", description: "дизайн", price: 300, category: "Дизайн" },
  { id: 2, title: "React", description: "вёрстка", price: 100, category: "Разработка" },
];
test("фильтр по категории", () => expect(filterServices(sv, { category: "Дизайн" })).toHaveLength(1));
test("поиск без учёта регистра", () => expect(filterServices(sv, { q: "REACT" })[0].id).toBe(2));
test("сортировка по цене", () => expect(filterServices(sv, { sort: "asc" }).map(x => x.id)).toEqual([2, 1]));
test("статистика и выручка", () => {
  const o = [{ serviceId: 1, status: "Готово" }, { serviceId: 2, status: "Новая" }];
  const s = stats([{}], sv, o);
  expect(s.revenue).toBe(300);
  expect(s.byStatus[0]).toEqual({ status: "Новая", count: 1 });
});
