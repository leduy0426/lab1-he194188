import React, { useState, useEffect } from "react";
import { Modal, Button, Badge, Row, Col } from "react-bootstrap";

const ProductModal = ({ show, onHide, product }) => {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (show) {
      setQuantity(1);
    }
  }, [show, product]);

  if (!product) return null;

  const { name, category, price, rating, stock, image } = product;

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const total = price * quantity;

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title className="fw-bold">{name}</Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4">
        <Row className="align-items-center">
          <Col md={6} className="text-center mb-3 mb-md-0">
            <img
              src={image}
              alt={name}
              className="img-fluid rounded shadow-sm border"
              style={{ maxHeight: "280px", objectFit: "cover" }}
            />
          </Col>

          <Col md={6}>
            <div className="mb-2">
              <Badge bg="info" className="me-2 px-2 py-1">
                {category}
              </Badge>
              {stock === 0 ? (
                <Badge bg="danger">Out of Stock</Badge>
              ) : (
                <Badge bg="success">In Stock ({stock} sản phẩm)</Badge>
              )}
            </div>

            <p className="mb-2">
              <strong>Đánh giá:</strong> ⭐ {rating} / 5
            </p>

            <p className="fs-3 fw-bold text-primary mb-3">
              Đơn giá: $
              {typeof price === "number" ? price.toLocaleString() : price}
            </p>

            {/* Quantity Controller: [-] 1 [+] */}
            <div className="mb-3">
              <label className="fw-semibold d-block mb-1">
                Số lượng (Quantity):
              </label>
              <div className="d-flex align-items-center gap-2">
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={handleDecrease}
                  disabled={quantity <= 1}
                  style={{ width: "38px", fontWeight: "bold" }}
                >
                  -
                </Button>
                <span className="fs-5 px-3 py-1 bg-light rounded border fw-bold">
                  {quantity}
                </span>
                <Button
                  variant="outline-secondary"
                  size="sm"
                  onClick={handleIncrease}
                  style={{ width: "38px", fontWeight: "bold" }}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Total Display */}
            <div className="p-3 bg-light rounded border mt-3">
              <span className="fw-semibold text-muted">
                Tổng thành tiền (Total):{" "}
              </span>
              <span className="fs-4 fw-bold text-success ms-2">
                ${total.toLocaleString()}
              </span>
            </div>
          </Col>
        </Row>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ProductModal;
