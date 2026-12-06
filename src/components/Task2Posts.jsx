import React, { useState } from 'react';

export default function Task2Posts() {
  const [posts, setPosts] = useState([]);

  const addPost = (title, content) => {
    setPosts([...posts, { id: Date.now(), title, content, date: new Date().toLocaleString() }]);
  };

  const deletePost = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  return (
    <div>
      <h2>Посты (Задание 2)</h2>
      <PostForm addPost={addPost} />
      <div style={{ marginTop: '20px' }}>
        {posts.map(p => (
          <div key={p.id} style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px', borderRadius: '5px' }}>
            <h3>{p.title}</h3>
            <small style={{ color: 'gray' }}>{p.date}</small>
            <p>{p.content}</p>
            <button onClick={() => deletePost(p.id)}>Удалить</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function PostForm({ addPost }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && content) {
      addPost(title, content);
      setTitle(''); setContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
      <input placeholder="Заголовок" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Текст поста" value={content} onChange={e => setContent(e.target.value)} />
      <button type="submit">Добавить пост</button>
    </form>
  );
}