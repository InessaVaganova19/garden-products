import styles from "./index.module.css";
import Button from "../Button";
import { NavLink } from "react-router-dom";

export default function Banner() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.overlay}></div>
            <div className={styles.photo} />

            <div className={"container " + styles.content}>
                <h1 className={styles.title}>
                    Amazing Discounts on
                    <br />
                    Garden Products!
                </h1>

                <NavLink to="/categories">
                    <Button>Check out</Button>
                </NavLink>
            </div>
        </div>
    );
}
