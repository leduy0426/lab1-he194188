import React from "react";
import { Card, Button, Badge } from "react-bootstrap";

const ProductCard = ({ product, onViewDetail, onBuy }) => {
  const { id, name, category, price, rating, stock, image } = product;

  const formattedPrice =
    typeof price === "number" ? price.toLocaleString() : price;

  return (
    <Card className="h-100 shadow-sm border-0 position-relative product-card">
      {rating >= 4.5 && (
        <Badge
          bg="warning"
          text="dark"
          className="position-absolute top-0 end-0 m-2 px-2 py-1 shadow-sm z-1"
        >
          ⭐ Best Seller
        </Badge>
      )}

      <div className="overflow-hidden">
        <Card.Img
          variant="top"
          src={
            image || "https://via.placeholder.com/300x200?text=Product+Image"
          }
          alt={name}
          style={{ height: "180px", objectFit: "cover" }}
        />
      </div>

      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Badge bg="secondary" className="mb-2">
            {category}
          </Badge>

          {stock === 0 ? (
            <Badge bg="danger">Out of Stock</Badge>
          ) : (
            <Badge bg="success">In Stock</Badge>
          )}
        </div>

        <Card.Title className="fs-6 fw-bold mb-2">{name}</Card.Title>

        <Card.Text className="text-muted small mb-1">
          <strong>Đánh giá:</strong> ⭐ {rating} / 5
        </Card.Text>

        <Card.Text className="text-muted small mb-3">
          <strong>Tồn kho:</strong> {stock} sản phẩm
        </Card.Text>

        <div className="mt-auto pt-2 border-top">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="fs-5 fw-bold text-primary">${formattedPrice}</span>

            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => onViewDetail(product)}
            >
              View Detail
            </Button>
          </div>

          <Button
            variant={stock > 0 ? "success" : "secondary"}
            size="sm"
            className={`w-100 fw-bold ${stock > 0 ? "btn-buy" : "btn-out-of-stock"}`}
            disabled={stock === 0}
            onClick={() => onBuy && onBuy(id)}
          >
            {stock > 0 ? "🛒 Mua ngay" : "❌ Out of Stock"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
