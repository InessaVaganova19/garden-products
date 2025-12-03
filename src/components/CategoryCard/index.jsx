import React from "react";
import styles from "./index.module.css";
import { fetchImg } from "../../utils/serverAssets";
import { NavLink } from "react-router-dom";

export default function CategoryCard({ className, options }) {
    const { id, title, image } = options;
    return (
        <div className={styles.card + " " + className}>
            <NavLink to={"/categories/" + id}>
                <div
                    className={styles.photo}
                    style={{ backgroundImage: "url(" + fetchImg(image) + ")" }}
                ></div>

                <div className={styles.title}>{title}</div>
            </NavLink>
        </div>
    );
}
