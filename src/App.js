import React, { useState } from "react";
import logo from "./logo.svg";
import "./App.css";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import ProductFilter from "./components/ProductFilter";
import ProductList from "./components/ProductList";
import ProductModal from "./components/ProductModal";
import { Container } from "react-bootstrap";

const initialProducts = [
  {
    id: 1,
    name: "Áo Veston Nam Lịch Lãm",
    category: "Men",
    inputPrice: 120,
    price: 180,
    outPrice: 180,
    stock: 8,
    rating: 4.9,
    image: "/Images/nam1.jpg",
  },
  {
    id: 2,
    name: "Áo Sơ Mi Nam Casual",
    category: "Men",
    inputPrice: 35,
    price: 65,
    outPrice: 65,
    stock: 0,
    rating: 4.3,
    image: "/Images/nam2.jpg",
  },
  {
    id: 3,
    name: "Trang Phục Nam Phong Cách",
    category: "Men",
    inputPrice: 85,
    price: 130,
    outPrice: 130,
    stock: 12,
    rating: 4.7,
    image: "/Images/nam3.jpg",
  },
  {
    id: 4,
    name: "Đầm Nữ Sang Trọng Mùa Hè",
    category: "Women",
    inputPrice: 90,
    price: 160,
    outPrice: 160,
    stock: 5,
    rating: 4.8,
    image: "/Images/Nu1.jpg",
  },
  {
    id: 5,
    name: "Áo Kiểu Nữ Thời Trang",
    category: "Women",
    inputPrice: 40,
    price: 75,
    outPrice: 75,
    stock: 0,
    rating: 4.4,
    image: "/Images/Nu2.jpg",
  },
  {
    id: 6,
    name: "Váy Nữ Công Sở Thanh Lịch",
    category: "Women",
    inputPrice: 70,
    price: 125,
    outPrice: 125,
    stock: 15,
    rating: 4.6,
    image: "/Images/Nu3.jpg",
  },
];

function App() {
  const [category, setCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [productList, setProductList] = useState(initialProducts);

  // Lấy danh mục hiện có
  const categories = Array.from(new Set(productList.map((p) => p.category)));

  // Lọc sản phẩm theo danh mục
  const filteredProducts = productList.filter((product) => {
    return category === "All" || product.category === category;
  });

  const handleViewDetail = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleBuyProduct = (productId) => {
    setProductList((prevList) =>
      prevList.map((product) =>
        product.id === productId && product.stock > 0
          ? { ...product, stock: product.stock - 1 }
          : product,
      ),
    );
  };

  return (
    <div className="App bg-light min-vh-100 pb-5">
      <Header />

      <HeroBanner />

      <Container className="my-4">
        <div id="products">
          <ProductList
            products={filteredProducts}
            onViewDetail={handleViewDetail}
            onBuy={handleBuyProduct}
          />
        </div>

        {/* Modal Chi Tiết Sản Phẩm */}
        <ProductModal
          show={showModal}
          onHide={handleCloseModal}
          product={selectedProduct}
        />
      </Container>
    </div>
  );
}

export default App;
