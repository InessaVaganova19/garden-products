import React from "react";
import { useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { addItem } from "../../store/cartSlice";
import { fetchImg } from "../../utils/serverAssets";
import Button from "../Button";
import styles from "./index.module.css";

export default function ProductCard({ className, options }) {
    const { id, title, image, price, discont_price: discountPrice } = options;

    const discountPercentage =
        discountPrice !== null
            ? Math.round(100 * (1 - discountPrice / price))
            : null;

    const dispatch = useDispatch();

    function onAddToCart(event) {
        event.preventDefault();
        event.stopPropagation();
        dispatch(
            addItem({
                item: options,
                quantity: 1,
            })
        );
    }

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

                    <div className={styles.buttonWrapper}>
                        <Button className={styles.button} onClick={onAddToCart}>
                            Add to cart
                        </Button>
                    </div>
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
