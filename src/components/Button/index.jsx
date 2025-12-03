import React from "react";
import styles from "./index.module.css";

export default function Button({ children, className, onClick }) {
    return (
        <button onClick={onClick} className={styles.button + " " + className}>
            {children}
        </button>
    );
}
