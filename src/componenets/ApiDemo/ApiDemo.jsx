import React, { useState } from 'react';
import Header from '../Header/header.jsx';
import Footer from '../Footer/footer.jsx';
import PostList from './PostList.jsx';
import PostForm from './PostForm.jsx';
import Spinner from '../Spinner/Spinner.jsx';
import ErrorMessage from '../ErrorMessage/ErrorMessage.jsx';
import { usePosts } from '../../hooks/usePosts';
import styles from './ApiDemo.module.css';

const ApiDemo = () => {
  const [editing, setEditing] = useState(null);
  const [mode, setMode] = useState('PATCH');

  const { posts, isLoading, isError, error, refetch, createPost, updatePost, deletePost } = usePosts();

  return (
    <div className={styles.wrapper}>
      <Header />
      <main className={styles.main}>
        <h1 className={styles.title}>Демонстрация HTTP (React Query + хуки)</h1>

        <section className={styles.controls}>
          <div>
            <strong>Режим обновления:</strong>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="mode"
                value="PATCH"
                checked={mode === 'PATCH'}
                onChange={() => setMode('PATCH')}
              /> PATCH (частичное)
            </label>
            <label className={styles.radioLabel}>
              <input
                type="radio"
                name="mode"
                value="PUT"
                checked={mode === 'PUT'}
                onChange={() => setMode('PUT')}
              /> PUT (полное)
            </label>
          </div>
          <div className={styles.refresh}>
            <button onClick={() => refetch()}>Обновить список</button>
          </div>
        </section>

        <section className={styles.formSection}>
          <h2>Создать новый пост</h2>
          <PostForm
            onSubmit={async (data) => {
              await createPost(data);
            }}
            submitLabel="Создать"
          />
        </section>

        <section className={styles.listSection}>
          <h2>Список постов</h2>

          {isLoading && <Spinner />}
          {isError && <ErrorMessage message={error?.message} />}

          {!isLoading && !isError && posts && (
            <PostList
              posts={posts}
              onEdit={(post) => setEditing(post)}
              onDelete={async (id) => await deletePost(id)}
            />
          )}

          {editing && (
            <div className={styles.editPanel}>
              <h3>Редактировать пост #{editing.id}</h3>
              <PostForm
                initial={{ title: editing.title, body: editing.body }}
                onSubmit={async (data) => {
                  await updatePost({ id: editing.id, data, mode });
                  setEditing(null);
                }}
                submitLabel="Сохранить"
                onCancel={() => setEditing(null)}
              />
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ApiDemo;
