import React from 'react';
import styles from './PostList.module.css';

const PostList = ({ posts, onEdit, onDelete }) => {
  if (!posts || posts.length === 0) {
    return <div>Нет постов для отображения.</div>;
  }

  return (
    <div className={styles.grid}>
      {posts.map(post => (
        <article key={post.id} className={styles.card}>
          <h3 className={styles.title}>{post.title}</h3>
          <p className={styles.body}>{post.body}</p>
          <div className={styles.actions}>
            <button onClick={() => onEdit(post)}>Редактировать</button>
            <button onClick={() => onDelete(post.id)}>Удалить</button>
          </div>
        </article>
      ))}
    </div>
  );
};

export default PostList;
