import React from "react";
import styles from "./index.module.css";

export default function BannerButton({ children }) {
    return <button className={styles.button}>{children}</button>;
}
