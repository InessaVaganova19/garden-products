import React from "react";
import { Provider } from "react-redux";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import MainPage from "./pages/MainPage";
import { store } from "./store";
import CategoriesPage from "./pages/CategoriesPage";
import ScrollToTop from "./utils/ScrollToTop";
// import AllProductsPage from './pages/AllProductsPage';
// import AllSalesPage from './pages/AllSalesPage';
// import ShoppingCartPage from './pages/ShoppingCartPage';
// import NotFoundPage from './pages/NotFoundPage';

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
                        {/* <Route path="/products" element={<AllProductsPage />} />
            <Route path="/sales" element={<AllSalesPage />} />
            <Route path="/cart" element={<ShoppingCartPage />} />
            <Route path="*" element={<NotFoundPage />} /> */}
                    </Routes>
                </Layout>
            </Router>
        </Provider>
    );
}

export default App;
