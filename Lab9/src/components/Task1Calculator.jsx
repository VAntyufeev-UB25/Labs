import React, { useState } from 'react';

export default function Task1Calculator() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [error, setError] = useState('');
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !quantity) {
      setError('Заполните все поля!');
      return;
    }
    if (isNaN(price) || isNaN(quantity) || price <= 0 || quantity <= 0) {
      setError('Цена и количество должны быть числами больше 0');
      return;
    }

    if (editId) {
      setProducts(products.map(p => p.id === editId ? { ...p, name, price: +price, quantity: +quantity } : p));
      setEditId(null);
    } else {
      setProducts([...products, { id: Date.now(), name, price: +price, quantity: +quantity }]);
    }
    
    setName(''); setPrice(''); setQuantity(''); setError('');
  };

  const handleEdit = (product) => {
    setName(product.name);
    setPrice(product.price);
    setQuantity(product.quantity);
    setEditId(product.id);
  };

  const handleDelete = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const totalSum = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);

  return (
    <div>
      <h2>Калькулятор продуктов</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input placeholder="Название" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Цена" type="number" value={price} onChange={e => setPrice(e.target.value)} />
        <input placeholder="Кол-во" type="number" value={quantity} onChange={e => setQuantity(e.target.value)} />
        <button type="submit">{editId ? 'Сохранить' : 'Добавить'}</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table border="1" cellPadding="10" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
        <thead>
          <tr><th>Название</th><th>Цена</th><th>Кол-во</th><th>Сумма</th><th>Действия</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} onDoubleClick={() => handleEdit(p)} style={{ cursor: 'pointer' }}>
              <td>{p.name}</td>
              <td>{p.price} руб.</td>
              <td>{p.quantity}</td>
              <td>{p.price * p.quantity} руб.</td>
              <td>
                <button onClick={() => handleDelete(p.id)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Итого: {totalSum} руб.</h3>
    </div>
  );
}