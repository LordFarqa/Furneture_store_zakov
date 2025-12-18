import React, { useState, useEffect, useCallback } from "react";
import styles from "./PostForm.module.css";

const PostForm = ({
  initial = { title: "", body: "" },
  onSubmit,
  submitLabel = "Отправить",
  onCancel
}) => {
  const [title, setTitle] = useState(initial.title || "");
  const [body, setBody] = useState(initial.body || "");
  const [localError, setLocalError] = useState(null);

  useEffect(() => {
    if (
      initial &&
      (initial.title !== undefined || initial.body !== undefined)
    ) {
      setTitle(initial.title || "");
      setBody(initial.body || "");
    }
  }, [initial]);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      setLocalError(null);

      if (!title.trim() || !body.trim()) {
        setLocalError("Заголовок и тело обязательны.");
        return;
      }

      onSubmit({ title: title.trim(), body: body.trim(), userId: 1 });

      if (!onCancel) {
        setTitle("");
        setBody("");
      }
    },
    [title, body]
  );
  console.log("hello --- rerender");

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {localError && <div className={styles.error}>{localError}</div>}
      <div className={styles.row}>
        <label>Заголовок</label>
        <input onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className={styles.row}>
        <label>Текст</label>
        <textarea value={body} onChange={(e) => setBody(e.target.value)} />
      </div>
      <div className={styles.controls}>
        <button type="submit">{submitLabel}</button>
        {onCancel && (
          <button type="button" onClick={onCancel}>
            Отмена
          </button>
        )}
      </div>
    </form>
  );
};

export default PostForm;
