import { useEffect } from "react";
import { useSelector } from "react-redux";
import Banner from "../../components/Banner";
import SectorHeader from "../../components/SectorHeader";

import { useDispatch } from "react-redux";
import CategoryCard from "../../components/CategoryCard";
import DiscountForm from "../../components/DiscountForm";
import ProductCard from "../../components/ProductCard";
import {
    fetchAllCategories,
    selectAllCategories,
    selectCategoriesLoading,
} from "../../store/categoriesSlice";
import {
    fetchAllProducts,
    selectAllSaleProducts,
    selectProductsLoading,
} from "../../store/productsSlice";
import styles from "./index.module.css";

function MainPage() {
    const dispatch = useDispatch();
    const categories = useSelector(selectAllCategories);
    const categoriesLoading = useSelector(selectCategoriesLoading);

    const products = useSelector(selectAllSaleProducts);
    const productsLoading = useSelector(selectProductsLoading);

    useEffect(() => {
        dispatch(fetchAllCategories());
    }, [dispatch]);

    useEffect(() => {
        dispatch(fetchAllProducts());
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

                {productsLoading && <div>Loading products</div>}
                {!productsLoading && (
                    <div className={styles.products}>
                        {products.slice(0, 4).map((product) => (
                            <ProductCard
                                key={product.id}
                                options={product}
                                className={styles.product}
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

export default MainPage;
