import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import {
    selectCartDiscountReceived,
    sendDiscount,
} from "../../store/cartSlice";
import BannerButton from "../BannerButton";
import styles from "./index.module.css";
import { useSelector } from "react-redux";

export default function DiscountForm() {
    const { register, handleSubmit } = useForm();

    const dispatch = useDispatch();
    const discountReceived = useSelector(selectCartDiscountReceived);

    function onSubmit(data) {
        dispatch(sendDiscount(data));
    }

    useEffect(() => {
        if (discountReceived) {
            alert("Купон получен!");
        }
    }, [discountReceived]);

    return (
        <div className={styles.wrapper}>
            <h2 className={styles.title}>5% off on the first order</h2>
            <div className={styles.formWrapper}>
                <img
                    className={styles.photo}
                    src="/discount-form.png"
                    alt="Discount"
                />
                <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                    <input
                        className={styles.input}
                        {...register("name")}
                        placeholder="Name"
                        type="text"
                    />
                    <input
                        className={styles.input}
                        {...register("phone")}
                        placeholder="Phone number"
                        type="phone"
                    />
                    <input
                        className={styles.input}
                        {...register("email")}
                        placeholder="Email"
                        type="email"
                    />
                    <br className={styles.formGap} />
                    <BannerButton type="submit">Get a discount</BannerButton>
                </form>
            </div>
        </div>
    );
}
