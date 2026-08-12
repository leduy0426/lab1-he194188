import React from 'react';
import { Carousel, Container, Button, Badge } from 'react-bootstrap';

const HeroBanner = () => {
  const slides = [
    {
      id: 1,
      image: "/Images/banner1.jpg",
      badge: "🎉 SIÊU KHUYẾN MÃI MÙA HÈ",
      title: "SUMMER SALE UP TO 50%",
      subtitle: "Bùng nổ ưu đãi thời trang & phụ kiện cao cấp giảm tới 50% trong mùa hè này!",
      buttonText: "🛒 SẮM NGAY BÂY GIỜ",
      buttonVariant: "danger"
    },
    {
      id: 2,
      image: "/Images/banner2.jpg",
      badge: "⚡ BỘ SƯU TẬP MỚI",
      title: "SUMMER SALE UP TO 50%",
      subtitle: "Khám phá bộ sưu tập thời trang Nam & Nữ hot nhất năm 2026.",
      buttonText: "🔥 XEM SẢN PHẨM HOT",
      buttonVariant: "warning"
    },
    {
      id: 3,
      image: "/Images/banner3.jpg",
      badge: "🚚 FREESHIP TOÀN QUỐC",
      title: "SUMMER SALE UP TO 50%",
      subtitle: "Miễn phí giao hàng toàn quốc cho tất cả các đơn hàng từ $50.",
      buttonText: "✨ KHÁM PHÁ NGAY",
      buttonVariant: "success"
    }
  ];

  return (
    <div className="hero-banner-wrapper mb-4">
      {/* Thanh thông báo Message Title nổi bật */}
      <div className="bg-danger text-white text-center py-2 fw-bold shadow-sm d-flex justify-content-center align-items-center gap-2">
        <Badge bg="light" text="danger" className="fs-6 px-3 py-1">SPECIAL OFFER</Badge>
        <span className="fs-5 tracking-wide">🔥 SUMMER SALE UP TO 50% - ĐỪNG BỎ LỠ! 🔥</span>
      </div>

      {/* Hero Carousel */}
      <Container className="p-0 my-3">
        <Carousel fade interval={3500} className="shadow rounded overflow-hidden">
          {slides.map((slide) => (
            <Carousel.Item key={slide.id} style={{ height: "400px" }}>
              <img
                className="d-block w-100 h-100"
                src={slide.image}
                alt={slide.title}
                style={{ objectFit: "cover", filter: "brightness(0.65)" }}
              />

              <Carousel.Caption className="d-flex flex-column align-items-center justify-content-center h-100 top-0 bottom-0 text-white">
                <Badge bg="warning" text="dark" className="fs-6 px-3 py-2 mb-2 shadow fw-bold">
                  {slide.badge}
                </Badge>
                
                <h1 className="display-4 fw-extrabold text-uppercase text-warning text-shadow mb-2">
                  {slide.title}
                </h1>

                <p className="fs-5 max-w-600 text-light fw-medium mb-3 text-shadow d-none d-md-block">
                  {slide.subtitle}
                </p>

                <Button
                  variant={slide.buttonVariant}
                  size="lg"
                  className="fw-bold px-4 py-2 shadow border-2"
                  href="#products"
                >
                  {slide.buttonText}
                </Button>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </div>
  );
};

export default HeroBanner;
