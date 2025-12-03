import React from "react";
import styles from "./index.module.css";
import { fetchImg } from "../../utils/serverAssets";
import { NavLink } from "react-router-dom";
import BannerButton from "../BannerButton";

export default function DiscountForm() {
    return (
        <div className={styles.wrapper}>
            <h2 className={styles.title}>5% off on the first order</h2>
            <div className={styles.formWrapper}>
                <img
                    className={styles.photo}
                    src="/discount-form.png"
                    alt="Discount"
                />
                <form className={styles.form}>
                    <input className={styles.input} placeholder="Name" type="text" />
                    <input className={styles.input} placeholder="Phone number" type="phone" />
                    <input className={styles.input} placeholder="Email" type="email" />
                    <br className={styles.formGap} />
                    <BannerButton type="submit">Get a discount</BannerButton>
                </form>
            </div>
        </div>
    );
}
