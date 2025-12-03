import { useEffect } from "react";
import { useSelector } from "react-redux";
import SectorHeader from "../../components/SectorHeader";

import { useDispatch } from "react-redux";
import CategoryCard from "../../components/CategoryCard";
import {
    fetchAllCategories,
    selectAllCategories,
    selectCategoriesLoading,
} from "../../store/categoriesSlice";
import styles from "./index.module.css";

export default function CategoriesPage() {
    const dispatch = useDispatch();
    const categories = useSelector(selectAllCategories);
    const categoriesLoading = useSelector(selectCategoriesLoading);

    useEffect(() => {
        dispatch(fetchAllCategories());
    }, [dispatch]);
    console.log(categories);

    return (
        <div className={styles.container + " container"}>
            <SectorHeader title="Categories" />

            {categoriesLoading && <div>Loading categories</div>}
            {!categoriesLoading && (
                <div className={styles.categories}>
                    {categories.map((category) => (
                        <CategoryCard
                            key={category.id}
                            options={category}
                            className={styles.category}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
