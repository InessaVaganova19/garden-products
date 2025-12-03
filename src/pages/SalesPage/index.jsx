import React from "react";
import styles from "./index.module.css";
import ProductsList from "../../components/ProductsList";
import SectorHeader from "../../components/SectorHeader";

export default function SalesPage() {
    return (
        <div className={styles.container + " container"}>
            <SectorHeader title="All sales" />
            <ProductsList onlyDiscount={true} />
        </div>
    );
}
