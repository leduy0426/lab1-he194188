import React from "react";
import { Container, Form, Card } from "react-bootstrap";

const ProductFilter = ({ category, setCategory, categories }) => {
  return (
    <Container className="mb-4">
      <Card className="p-3 shadow-sm border-0 bg-light">
        <Form>
          <Form.Group controlId="categoryFilter">
            <Form.Label className="fw-semibold">
              Filter by Category (Lọc theo danh mục):
            </Form.Label>
            <Form.Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="fw-medium"
            >
              <option value="All">All Categories (Tất cả sản phẩm)</option>
              {categories &&
                categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
            </Form.Select>
          </Form.Group>
        </Form>
      </Card>
    </Container>
  );
};

export default ProductFilter;
