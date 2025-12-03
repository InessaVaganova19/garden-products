import React from "react";
import styles from "./index.module.css";

export default function BannerButton({ children, type }) {
    return <button type="type" className={styles.button}>{children}</button>;
}
