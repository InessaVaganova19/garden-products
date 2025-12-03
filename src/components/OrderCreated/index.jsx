import React, { useState } from "react";
import { useDispatch } from "react-redux";
import styles from "./index.module.css";
import {
    clearOrderCreated,
    selectCartOrderCreated,
} from "../../store/cartSlice";
import { useSelector } from "react-redux";

export default function OrderCreated() {
    const orderCreated = useSelector(selectCartOrderCreated);

    const dispatch = useDispatch();

    function close() {
        dispatch(clearOrderCreated());
    }

    return (
        <>
            {orderCreated && (
                <div className={styles.wrapper}>
                    <div className={styles.overlay}></div>
                    <div className={styles.modal}>
                        <div className={styles.header}>
                            <p className={styles.title}>Congratulations!</p>
                            <button className={styles.close} onClick={close}>
                                <svg
                                    width="44"
                                    height="44"
                                    viewBox="0 0 44 44"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M33 11L11 33"
                                        stroke="white"
                                        stroke-width="3.66667"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                    <path
                                        d="M11 11L33 33"
                                        stroke="white"
                                        stroke-width="3.66667"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </button>
                        </div>
                        <p className={styles.text}>
                            Your order has been successfully placed on the
                            website.{" "}
                        </p>
                        <p className={styles.text}>
                            A manager will contact you shortly to confirm your
                            order.
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}
