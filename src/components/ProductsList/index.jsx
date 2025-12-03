import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import ProductCard from "../../components/ProductCard";
import {
    fetchAllProducts,
    selectFilteredProducts,
    selectProductsLoading,
} from "../../store/productsSlice";
import { filterProducts } from "../../utils/filterProducts";
import Checkbox from "../Checkbox";
import NumberInput from "../NumberInput";
import Select from "../Select";
import styles from "./index.module.css";

function ProductsList({
    onlyDiscount = false,
    allProductsSelector = selectFilteredProducts,
}) {
    const dispatch = useDispatch();
    const allProducts = useSelector(allProductsSelector);
    const [products, setProducts] = useState([]);
    const productsLoading = useSelector(selectProductsLoading);

    const sortOptions = [
        { label: "by default", value: "default" },
        { label: "newest", value: "newest" },
        { label: "price: high-low", value: "high-low" },
        { label: "price: low-high", value: "low-high" },
    ];

    const { control, watch } = useForm({
        defaultValues: {
            from: 0,
            to: 999999,
            discountedItems: onlyDiscount,
            sort: "default",
        },
    });

    const fromWatch = watch("from");
    const toWatch = watch("to");
    const discountedItemsWatch = watch("discountedItems");
    const sortWatch = watch("sort");

    useEffect(() => {
        setProducts(
            filterProducts(allProducts, {
                from: fromWatch,
                to: toWatch,
                discountedItems: discountedItemsWatch,
                sort: sortWatch,
            })
        );
    }, [fromWatch, toWatch, discountedItemsWatch, sortWatch, allProducts]);

    useEffect(() => {
        dispatch(fetchAllProducts());
    }, [dispatch]);

    return (
        <>
            <div>
                <div className={styles.filters}>
                    <div className={styles.filterBlock}>
                        <label className={styles.label}>Price</label>
                        <NumberInput
                            name="from"
                            control={control}
                            placeholder="from"
                        />
                        <NumberInput
                            name="to"
                            control={control}
                            placeholder="to"
                        />
                    </div>
                    {!onlyDiscount && (
                        <div className={styles.filterBlock}>
                            <label className={styles.label}>
                                Discounted items
                            </label>
                            <Checkbox
                                name="discountedItems"
                                control={control}
                            />
                        </div>
                    )}
                    <div className={styles.filterBlock}>
                        <label className={styles.label}>Sorted</label>
                        <Select
                            name="sort"
                            control={control}
                            options={sortOptions}
                        />
                    </div>
                </div>

                {productsLoading && <div>Loading products</div>}
                {!productsLoading && (
                    <div className={styles.products}>
                        {products.map((product) => (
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

export default ProductsList;
