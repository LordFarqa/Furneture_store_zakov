import $ from "jquery";

import "popper.js";

import React from "react";
import styles from "./orders_lider_section.module.css";
import "../../../libra/bootstrap-4.5.3-dist/css/bootstrap.css";
import "../../../libra/bootstrap-4.5.3-dist/css/bootstrap-grid.css";
import "../../../libra/slick-1.8.1/slick/slick.css";
import "../../../libra/slick-1.8.1/slick/slick-theme.css";

import "https://ajax.googleapis.com/ajax/libs/jquery/2.2.0/jquery.min.js";
import "//code.jquery.com/jquery-1.11.0.min.js";
import "//code.jquery.com/jquery-migrate-1.2.1.min.js";
import "../../../libra/slick-1.8.1/slick/slick.js";
import "../../../libra/bootstrap-4.5.3-dist/js/bootstrap.js";

window.jQuery = $;
window.$ = $;

const Section = () => {
  return (
    <div className={styles.main_section_header}>
      <h2 className={styles.main_section_title}>Лидеры продаж</h2>
      <div className={styles.main_section_controls}>
        <button
          className={`${styles.main_section_control} ${styles.prev_leaders}`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          className={`${styles.main_section_control} ${styles.next_leaders}`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 6L15 12L9 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Section;
