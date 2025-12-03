import React from "react";
import styles from "./index.module.css";
import SectorHeader from "../../components/SectorHeader";
import { useSelector } from "react-redux";
import { selectCartItems } from "../../store/cartSlice";
import CartItem from "../../components/CartItem";
import { NavLink } from "react-router-dom";
import Button from "../../components/Button";
import OrderForm from "../../components/OrderForm";
import OrderCreated from "../../components/OrderCreated";

export default function ShoppingCartPage() {
    const items = useSelector(selectCartItems);

    return (
        <div className={styles.container + " container"}>
            <SectorHeader
                title="Shopping cart"
                link="Back to the store"
                to="/"
            />

            <OrderCreated />

            {!items.length && (
                <>
                    <p className={styles.emptyText}>
                        Looks like you have no items in your basket currently.
                    </p>
                    <NavLink to="/">
                        <Button>Continue Shopping</Button>
                    </NavLink>
                </>
            )}

            {items.length ? (
                <>
                    <div className={styles.line}>
                        <div className={styles.items}>
                            {items.map((item) => (
                                <CartItem key={item.id} options={item} />
                            ))}
                        </div>
                        <OrderForm />
                    </div>
                </>
            ) : null}
        </div>
    );
}
