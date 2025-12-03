import React from "react";
import styles from "./index.module.css";
import { fetchImg } from "../../utils/serverAssets";
import { NavLink } from "react-router-dom";

export default function CategoryCard({ className, options }) {
    const { id, title, image, price, discont_price: discountPrice } = options;

    const discountPercentage =
        discountPrice !== null
            ? Math.round(100 * (1 - discountPrice / price))
            : null;

    return (
        <NavLink className={className} to={"/products/" + id}>
            <div className={styles.card}>
                <div
                    className={styles.photo}
                    style={{ backgroundImage: "url(" + fetchImg(image) + ")" }}
                >
                    {discountPercentage !== null && (
                        <div className={styles.discountPercentage}>
                            -{discountPercentage}%
                        </div>
                    )}
                </div>

                <div className={styles.info}>
                    <div className={styles.title}>{title}</div>
                    <div className={styles.priceLine}>
                        <div className={styles.price}>
                            ${discountPrice !== null ? discountPrice : price}
                        </div>
                        {discountPrice !== null && (
                            <div className={styles.discountPrice}>${price}</div>
                        )}
                    </div>
                </div>
            </div>
        </NavLink>
    );
}
