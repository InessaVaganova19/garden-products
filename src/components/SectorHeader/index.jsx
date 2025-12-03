import React from "react";
import styles from "./index.module.css";
import NavigationLink from "../NavigationLink";

export default function SectorHeader({ title, link, to }) {
    return (
        <div className={styles.wrapper}>
            <h2 className={styles.title}>{title}</h2>
            {link && (
                <>
                    <div className={styles.line} />
                    <NavigationLink to={to}>{link}</NavigationLink>
                </>
            )}
        </div>
    );
}
