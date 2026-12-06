import React, { useState } from 'react';
import { Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addPost, deletePost } from '../store/postsSlice';

function PostsList() {
  const posts = useSelector(state => state.posts);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Все посты (Redux)</h3>
      <Link to="/task3/add">Добавить пост</Link>
      <ul>
        {posts.map(post => (
          <li key={post.id} style={{ marginBottom: '10px' }}>
            <Link to={`/task3/post/${post.id}`}>{post.title}</Link>
            {' '}
            <button onClick={() => dispatch(deletePost(post.id))}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AddPost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && content) {
      dispatch(addPost(title, content));
      navigate('/task3');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
      <h3>Добавить пост</h3>
      <input placeholder="Заголовок" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea placeholder="Текст" value={content} onChange={e => setContent(e.target.value)} />
      <button type="submit">Сохранить</button>
      <Link to="/task3">Отмена</Link>
    </form>
  );
}

function SinglePost() {
  const { id } = useParams();
  const post = useSelector(state => state.posts.find(p => p.id === id));

  if (!post) return <p>Пост не найден</p>;

  return (
    <div>
      <h3>{post.title}</h3>
      <small>{new Date(post.date).toLocaleString()}</small>
      <p>{post.content}</p>
      <Link to="/task3">Назад к списку</Link>
    </div>
  );
}

export default function Task3Router() {
  return (
    <div>
      <h2>Задание 3: Redux + Страницы</h2>
      <Routes>
        <Route path="/" element={<PostsList />} />
        <Route path="/add" element={<AddPost />} />
        <Route path="/post/:id" element={<SinglePost />} />
      </Routes>
    </div>
  );
}