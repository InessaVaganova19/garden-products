export function filterProducts(allProducts, filters) {
    if (!filters) {
        return allProducts.slice();
    }
    const filteredProducts = allProducts.filter((product) => {
        const price =
            product.discont_price !== null
                ? product.discont_price
                : product.price;

        if (filters.from !== null && filters.from > price) {
            return false;
        }
        if (filters.to !== null && filters.to < price) {
            return false;
        }
        if (filters.discountedItems && product.discont_price === null) {
            return false;
        }
        return true;
    });

    switch (filters?.sort) {
        case "high-low": {
            filteredProducts.sort((a, b) => {
                const aPrice =
                    a.discont_price !== null ? a.discont_price : a.price;
                const bPrice =
                    b.discont_price !== null ? b.discont_price : b.price;
                return bPrice - aPrice;
            });
            break;
        }
        case "low-high": {
            filteredProducts.sort((a, b) => {
                const aPrice =
                    a.discont_price !== null ? a.discont_price : a.price;
                const bPrice =
                    b.discont_price !== null ? b.discont_price : b.price;
                return aPrice - bPrice;
            });
            break;
        }
        case "newest": {
            filteredProducts.sort((a, b) => {
                return b.createdAt - a.createdAt;
            });
            break;
        }
        default:
        case "default": {
            break;
        }
    }

    return filteredProducts;
}