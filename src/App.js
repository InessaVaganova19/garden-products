import React from "react";
import { Provider } from "react-redux";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import CategoriesPage from "./pages/CategoriesPage";
import CategoryProductsPage from "./pages/CategoryProductsPage";
import MainPage from "./pages/MainPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProductPage from "./pages/ProductPage";
import ProductsPage from "./pages/ProductsPage";
import SalesPage from "./pages/SalesPage";
import ShoppingCartPage from "./pages/ShoppingCartPage";
import { store } from "./store";
import ScrollToTop from "./utils/ScrollToTop";

function App() {
    return (
        <Provider store={store}>
            <Router>
                <ScrollToTop />
                <Layout>
                    <Routes>
                        <Route path="/" element={<MainPage />} />
                        <Route
                            path="/categories"
                            element={<CategoriesPage />}
                        />
                        <Route
                            path="/categories/:id"
                            element={<CategoryProductsPage />}
                        />
                        <Route path="/products/:id" element={<ProductPage />} />
                        <Route path="/products" element={<ProductsPage />} />
                        <Route path="/sales" element={<SalesPage />} />
                        <Route path="/cart" element={<ShoppingCartPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </Layout>
            </Router>
        </Provider>
    );
}

export default App;
