import React from 'react';
import styles from './ErrorMessage.module.css';

const ErrorMessage = ({ message }) => (
  <div className={styles.error} role="alert">{message}</div>
);

export default ErrorMessage;
