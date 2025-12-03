import { useEffect } from "react";
import { useSelector } from "react-redux";
import Banner from "../../components/Banner";
import SectorHeader from "../../components/SectorHeader";

import { useDispatch } from "react-redux";
import {
    fetchAllCategories,
    selectAllCategories,
    selectCategoriesLoading,
} from "../../store/categoriesSlice";
import CategoryCard from "../../components/CategoryCard";
import styles from "./index.module.css";
import DiscountForm from "../../components/DiscountForm";

function MainPage() {
    const dispatch = useDispatch();
    const categories = useSelector(selectAllCategories);
    const categoriesLoading = useSelector(selectCategoriesLoading);

    useEffect(() => {
        dispatch(fetchAllCategories());
    }, [dispatch]);

    return (
        <>
            <Banner />
            <div className="container">
                <SectorHeader
                    title="Categories"
                    link="All categories"
                    to="/categories"
                />

                {categoriesLoading && <div>Loading categories</div>}
                {!categoriesLoading && (
                    <div className={styles.categories}>
                        {categories.slice(0, 4).map((category) => (
                            <CategoryCard
                                key={category.id}
                                options={category}
                                className={styles.category}
                            />
                        ))}
                    </div>
                )}

                <DiscountForm />

                <SectorHeader title="Sales" link="All sales" to="/sales" />
            </div>
        </>
    );
}

export default MainPage;
