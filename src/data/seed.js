export const USERS = [
  { id: 1, name: "Администратор", email: "admin@mail.ru", password: "admin123", role: "admin", about: "Владелец портфолио" },
  { id: 2, name: "Анна Иванова", email: "anna@mail.ru", password: "123456", role: "user", about: "Заказчик" },
];
export const SERVICES = [
  { id: 1, title: "Дизайн лендинга", description: "Макет одностраничного сайта в Figma с адаптивной версткой.", price: 15000, category: "Дизайн", userId: 2 },
  { id: 2, title: "Вёрстка на React", description: "Перенос макета в компоненты React, адаптив, анимации.", price: 25000, category: "Разработка", userId: null },
  { id: 3, title: "Поддержка сайта", description: "Обновление контента и мелкие правки в течение месяца.", price: 5000, category: "Поддержка", userId: null },
  { id: 4, title: "Фирменный стиль", description: "Логотип, палитра и руководство по использованию.", price: 18000, category: "Дизайн", userId: null },
  { id: 5, title: "Интернет-магазин", description: "Каталог, корзина и личный кабинет покупателя.", price: 60000, category: "Разработка", userId: null },
  { id: 6, title: "Аудит интерфейса", description: "Разбор удобства сайта и список улучшений.", price: 8000, category: "Поддержка", userId: null },
];
export const ORDERS = [{ id: 1, serviceId: 2, userId: 2, status: "В работе", date: "2026-12-01" }];
