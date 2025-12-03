import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
    makeOrder,
    selectCartItemCount,
    selectCartTotal,
} from "../../store/cartSlice";
import Button from "../Button";
import styles from "./index.module.css";

export default function OrderForm() {
    const { register, handleSubmit } = useForm();
    const itemCount = useSelector(selectCartItemCount);
    const total = useSelector(selectCartTotal);
    const [orderCreated, setOrderCreated] = useState(false);

    const dispatch = useDispatch();

    function onSubmit(data) {
        dispatch(makeOrder(data));
        setOrderCreated(true);
    }

    return (
        <div className={styles.wrapper}>
            <h2 className={styles.title}>Order Details</h2>
            <p className={styles.items}>
                {itemCount} {itemCount > 1 ? "items" : "item"}
            </p>
            <div className={styles.totalRow}>
                <p className={styles.totalLabel}>Total</p>
                <p className={styles.total}>${total}</p>
            </div>
            <div className={styles.formWrapper}>
                <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                    <input
                        {...register("name")}
                        className={styles.input}
                        required
                        placeholder="Name"
                        type="text"
                    />
                    <input
                        {...register("phone")}
                        className={styles.input}
                        required
                        placeholder="Phone number"
                        type="phone"
                    />
                    <input
                        {...register("email")}
                        className={styles.input}
                        required
                        placeholder="Email"
                        type="email"
                    />
                    <br className={styles.formGap} />
                    <Button type="submit">Order</Button>
                </form>
            </div>
        </div>
    );
}
