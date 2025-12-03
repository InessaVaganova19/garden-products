import React from "react";
import styles from "./index.module.css";
import Button from "../../components/Button";
import { NavLink } from "react-router-dom";

export default function NotFoundPage() {
    return (
        <div className={styles.wrapper + " container"}>
            <div className={styles.photo}>
                <span className={styles.photoDigit}>4</span>
                <img src="/404.png" alt="404" className={styles.photoImage} />
                <span className={styles.photoDigit}>4</span>
            </div>

            <h1 className={styles.title}>Page Not Found</h1>

            <p className={styles.subtitle}>
                We’re sorry, the page you requested could not be found. Please <br />
                go back to the homepage.
            </p>

            <NavLink to="/">
                <Button>Go Home</Button>
            </NavLink>
        </div>
    );
}
