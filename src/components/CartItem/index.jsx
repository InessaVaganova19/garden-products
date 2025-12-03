import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { updateQuantity, removeItem } from "../../store/cartSlice";
import { fetchImg } from "../../utils/serverAssets";
import NumberPicker from "../NumberPicker";
import styles from "./index.module.css";

export default function CartItem({ className, options }) {
    const {
        id,
        title,
        image,
        price,
        discont_price: discountPrice,
        quantity,
    } = options;

    const { control, getValues, watch } = useForm({
        defaultValues: { quantity },
    });

    const quantityWatch = watch("quantity");

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(updateQuantity({ id, quantity: quantityWatch }));
    }, [id, dispatch, quantityWatch]);

    function onRemove() {
        dispatch(removeItem(id));
    }

    return (
        <div className={styles.card}>
            <div
                className={styles.photo}
                style={{ backgroundImage: "url(" + fetchImg(image) + ")" }}
            ></div>

            <div className={styles.content}>
                <div className={styles.header}>
                    <div className={styles.title}>{title}</div>
                    <button onClick={onRemove} className={styles.removeButton}>
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M18 6L6 18"
                                stroke="#282828"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M6 6L18 18"
                                stroke="#282828"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>

                <div className={styles.cartLine}>
                    <NumberPicker control={control} name="quantity" />
                    <div className={styles.price}>
                        ${discountPrice !== null ? discountPrice : price}
                    </div>
                    {discountPrice !== null && (
                        <div className={styles.discountPrice}>${price}</div>
                    )}
                </div>
            </div>
        </div>
    );
}
