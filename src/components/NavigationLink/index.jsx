import React from "react";
import styles from "./index.module.css";
import { NavLink } from "react-router-dom";

export default function NavigationLink({ children, to }) {
    return (
        <NavLink to={to}>
            <button className={styles.button}>{children}</button>
        </NavLink>
    );
}
