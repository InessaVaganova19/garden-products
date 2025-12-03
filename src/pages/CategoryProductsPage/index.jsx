import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import ProductsList from "../../components/ProductsList";
import SectorHeader from "../../components/SectorHeader";
import {
    fetchCategoryById,
    selectCategoriesLoading,
    selectCategoryProducts,
    selectCurrentCategory,
} from "../../store/categoriesSlice";
import styles from "./index.module.css";

export default function CategoryProductsPage() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const category = useSelector(selectCurrentCategory);
    const isLoading = useSelector(selectCategoriesLoading);

    useEffect(() => {
        dispatch(fetchCategoryById(id));
    }, [dispatch, id]);

    if (isLoading || !category) {
        return <div>Loading...</div>;
    }

    return (
        <div className={styles.container + " container"}>
            <SectorHeader title={category.title} />
            <ProductsList allProductsSelector={selectCategoryProducts} />
        </div>
    );
}
