import React from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import ProductCard from './ProductCard';

const ProductList = ({ products, onViewDetail, onBuy }) => {
  if (!products || products.length === 0) {
    return (
      <Container className="my-4">
        <Alert variant="info" className="text-center">
          Không tìm thấy sản phẩm nào phù hợp với bộ lọc.
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <Row className="g-4">
        {products.map((product) => (
          <Col xs={12} md={6} lg={4} key={product.id}>
            <ProductCard product={product} onViewDetail={onViewDetail} onBuy={onBuy} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ProductList;
