import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Button from "../../components/Button";
import NumberPicker from "../../components/NumberPicker";
import { addItem } from "../../store/cartSlice";
import {
    fetchProductById,
    selectCurrentProduct,
    selectProductsLoading,
} from "../../store/productsSlice";
import { fetchImg } from "../../utils/serverAssets";
import styles from "./index.module.css";

export default function ProductPage() {
    const { control, getValues } = useForm({
        defaultValues: { quantity: 1 },
    });

    const { id } = useParams();
    const dispatch = useDispatch();
    const product = useSelector(selectCurrentProduct);
    const isLoading = useSelector(selectProductsLoading);

    useEffect(() => {
        dispatch(fetchProductById(id));
    }, [dispatch, id]);

    if (isLoading || !product) {
        return <div>Loading...</div>;
    }

    const discountPrice = product.discont_price;

    const discountPercentage = Math.round(
        100 * (1 - discountPrice / product.price)
    );

    const onAddToCart = () => {
        dispatch(
            addItem({
                item: product,
                quantity: getValues().quantity,
            })
        );
    };

    return (
        <div className={styles.container + " container"}>
            <div className={styles.photoWrapper}>
                <img
                    className={styles.photo}
                    src={fetchImg(product.image)}
                    alt={product.title}
                />
            </div>

            <div className={styles.content}>
                <h1 className={styles.title}>{product.title}</h1>
                <div className={styles.priceLine}>
                    <div className={styles.price}>
                        $
                        {discountPrice !== null ? discountPrice : product.price}
                    </div>
                    {discountPrice !== null && (
                        <>
                            <div className={styles.discountPrice}>
                                {product.price}
                            </div>
                            <div className={styles.percentageDiscount}>
                                -{discountPercentage}%
                            </div>
                        </>
                    )}
                </div>

                <div className={styles.cartLine}>
                    <NumberPicker control={control} name="quantity" />
                    <Button onClick={onAddToCart} className={styles.cartButton}>
                        Add to cart
                    </Button>
                </div>
                <p className={styles.descriptionTitle}>Description</p>
                <p className={styles.description}>{product.description}</p>
            </div>
        </div>
    );
}
