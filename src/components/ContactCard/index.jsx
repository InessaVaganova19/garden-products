import React from "react";
import styles from "./index.module.css";

export default function ContactCard({ label, children, className }) {
    return (
        <div className={styles.card + ' ' + className}>
            <div className={styles.label}>{label}</div>
            <div className={styles.value}>{children}</div>
        </div>
    );
}
