import React, { useState, useEffect } from "react";
import Slideshow from "../../components/Slideshow";
import { Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Button,
  Card,
  Modal,
  Form,
} from "react-bootstrap";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import {
  AiOutlineRise,
  AiOutlineMail,
  AiOutlineAntDesign,
} from "react-icons/ai";
import { MdMouse } from "react-icons/md";
import { FaInstagram, FaLaptopCode } from "react-icons/fa";
import { BsStarFill } from "react-icons/bs";
import BrandScroller from "../BrandScroller";
import WhyChooseUsSlider from "../WhyChooseUsSlider";

function Home() {
  const [billing, setBilling] = useState("monthly");
  const [hovered, setHovered] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Show form after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowForm(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleCloseForm = () => setShowForm(false);

  const plans = [
    {
      title: "Starter",
      description: "Starter pack to help you get started",
      btnText: "Get Started",
      recommended: false,
      pricing: { monthly: "Free", yearly: "$0/yr" },
    },
    {
      title: "Pro",
      description: "More power for small teams",
      btnText: "Get Started",
      recommended: true,
      pricing: { monthly: "$20/mo", yearly: "$200/yr" },
    },
    {
      title: "Business+",
      description:
        "For companies that need to manage work across multiple teams",
      btnText: "Get Started",
      recommended: false,
      pricing: { monthly: "$100/mo", yearly: "$1000/yr" },
    },
    {
      title: "Enterprise",
      description: "For enterprise needs",
      btnText: "Contact Sales",
      recommended: false,
      pricing: { monthly: "Custom", yearly: "Custom" },
    },
  ];

  const testimonials = [
    {
      name: "Alice Johnson",
      photo: "https://randomuser.me/api/portraits/women/1.jpg",
      feedback:
        "The PPC team completely transformed our ROI. Within months, our ad spend was optimized to perfection.",
      rating: 5,
    },
    {
      name: "Bob Smith",
      photo: "https://randomuser.me/api/portraits/men/2.jpg",
      feedback:
        "Our clicks doubled and conversion rates soared. A dedicated manager made all the difference.",
      rating: 5,
    },
    {
      name: "Catherine Lee",
      photo: "https://randomuser.me/api/portraits/women/3.jpg",
      feedback:
        "Seamless setup, continuous A/B testing, and clear reports—couldn’t ask for more.",
      rating: 5,
    },
    {
      name: "David Brown",
      photo: "https://randomuser.me/api/portraits/men/4.jpg",
      feedback:
        "Their advanced targeting reached our ideal audience and boosted qualified leads massively.",
      rating: 5,
    },
    {
      name: "Emma Davis",
      photo: "https://randomuser.me/api/portraits/women/5.jpg",
      feedback:
        "Great support, real-time insights, and visible ROI improvements each month.",
      rating: 5,
    },
    {
      name: "Frank Miller",
      photo: "https://randomuser.me/api/portraits/men/6.jpg",
      feedback:
        "Expert PPC audits uncovered issues we never knew existed—game changer.",
      rating: 5,
    },
  ];

  return (
    <div className="bg-dark text-light">
      <Slideshow />
      <BrandScroller/>
      <WhyChooseUsSlider />

      {/* Auto Form Modal */}
      <Modal show={showForm} onHide={handleCloseForm} centered>
        <Modal.Header closeButton>
          <Modal.Title>Get Started With Us</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Enter your email" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control type="tel" placeholder="Enter your phone number" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Your message..." />
            </Form.Group>
            <div className="d-flex justify-content-between">
              <Button variant="secondary" onClick={handleCloseForm}>
                Minimize
              </Button>
              <Button variant="success">Submit</Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Hero Section */}
      <section className="py-5 bg-dark text-light">
        <div className="container text-center">
          <h6 className="text-uppercase text-primary fw-semibold">
            Elevate Your Brand
          </h6>
          <h1 className="display-4 fw-bold">
            Powerful Digital Marketing Solutions
          </h1>
          <p className="lead text-muted">
            We help businesses grow their online presence and drive real results
            through innovative strategies.
          </p>

          <div
            className="mt-4 p-3"
            style={{
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "0.75rem",
            }}
          >
            <div className="row g-0">
              {[
                {
                  icon: <AiOutlineRise size={50} className="text-success" />,
                  title: "SEO Optimization",
                  desc: "Boost your search engine rankings and attract quality traffic to your website.",
                  nav: "/DigitalMarketing",
                },
                {
                  icon: <MdMouse size={50} className="text-info" />,
                  title: "PPC Campaigns",
                  desc: "Maximize ROI with targeted pay-per-click advertising.",
                  nav: "/PPC",
                },
                {
                  icon: <AiOutlineMail size={50} className="text-warning" />,
                  title: "Email Marketing",
                  desc: "Engage customers with personalized email campaigns that nurture leads.",
                  nav: "/EmailMarketing",
                },
                {
                  icon: <FaInstagram size={50} className="text-primary" />,
                  title: "Social Media Management",
                  desc: "Grow your brand’s reach across platforms with consistent content.",
                  nav: "/SocialMediaMarketing",
                },
                {
                  icon: <AiOutlineAntDesign size={50} className="text-danger" />,
                  title: "Web Design",
                  desc: "Craft compelling visuals that captivate your audience, communicate your value, and inspire action.",
                  nav: "/WebDesign",
                },
                {
                  icon: <FaLaptopCode size={50} className="text-info" />,
                  title: "Web Development",
                  desc: "Build robust websites with responsive, scalable code.",
                  nav: "/WebDevelopment",
                },
              ].map((item, i) => (
                <div key={i} className="col-md-4 col-sm-6 p-3">
                  <Card
                    className="h-100 shadow-sm text-center"
                    style={{
                      backgroundColor: "#000",
                      width: "100%",
                      minHeight: "350px",
                      borderRadius: "0.5rem",
                      border: "1px solid rgba(255,255,255,0.3)",
                    }}
                  >
                    <Card.Body className="d-flex flex-column justify-content-center">
                      <div>
                        <div
                          className="d-inline-flex align-items-center justify-content-center rounded-circle border border-light mb-3"
                          style={{ width: "70px", height: "70px" }}
                        >
                          {item.icon}
                        </div>
                        <h5 className="fw-semibold text-white">{item.title}</h5>
                        <p className="text-light">{item.desc}</p>
                        <Link
                          to={item.nav}
                          className="btn btn-outline-light btn-sm mt-2"
                        >
                          Learn More
                        </Link>
                      </div>
                    </Card.Body>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <Container
        className="py-5 text-center text-light border border-secondary rounded"
        style={{ backgroundColor: "#000000" }}
      >
        <h6 className="text-secondary">PRICING</h6>
        <h3 className="mb-4">Our Flexible Pricing Plan</h3>
        <p className="mb-5">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna.
        </p>
        <div className="d-flex justify-content-center mb-4">
          <Button
            variant={billing === "monthly" ? "success" : "outline-light"}
            className="me-2"
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </Button>
          <Button
            variant={billing === "yearly" ? "success" : "outline-light"}
            onClick={() => setBilling("yearly")}
          >
            Yearly
          </Button>
          <span className="ms-3 text-warning align-self-center">
            SAVE UP TO 30%
          </span>
        </div>
        <Row
          className="g-3 justify-content-center"
          style={{ columnGap: "15px", flexWrap: "nowrap", overflowX: "auto" }}
        >
          {plans.map((plan, idx) => (
            <Col key={idx} sm={6} md={3} style={{ maxWidth: "280px" }}>
              <Card
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                className={`h-100 text-center position-relative border ${
                  plan.recommended ? "border-success" : "border-secondary"
                } ${
                  hovered === idx
                    ? "bg-success text-dark shadow-lg"
                    : "bg-dark text-light"
                }`}
                style={{ transition: "transform 0.2s, box-shadow 0.2s" }}
              >
                {plan.recommended && (
                  <div className="position-absolute top-0 start-50 translate-middle badge bg-success">
                    Recommended
                  </div>
                )}
                <Card.Body className="py-4">
                  <Card.Title>{plan.title}</Card.Title>
                  <Card.Text className="mb-2 text-light">
                    {plan.description}
                  </Card.Text>
                  <h3
                    className={`fw-bold ${
                      hovered === idx
                        ? "text-dark"
                        : plan.recommended
                        ? "text-success"
                        : "text-light"
                    }`}
                  >
                    {plan.pricing[billing]}
                  </h3>
                  <Button
                    variant={
                      hovered === idx
                        ? "dark"
                        : plan.recommended
                        ? "success"
                        : "outline-light"
                    }
                    className="mt-3"
                  >
                    {plan.btnText}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Testimonials Section */}
      <section className="container-fluid bg-black py-5 mt-5 mb-5">
        <div className="container">
          <h6 className="text-secondary">TESTIMONIALS</h6>
          <h3 className="mt-5 mb-5">What Our Clients Are Saying?</h3>
          <Carousel
            arrows={false}
            autoPlay
            autoPlaySpeed={1000}
            infinite
            draggable
            pauseOnHover
            responsive={{
              superLargeDesktop: { breakpoint: { max: 4000, min: 1400 }, items: 6 },
              desktop: { breakpoint: { max: 1400, min: 1024 }, items: 6 },
              tablet: { breakpoint: { max: 1024, min: 768 }, items: 3 },
              mobile: { breakpoint: { max: 768, min: 0 }, items: 1 },
            }}
          >
            {testimonials.map((t, i) => (
              <Card
                key={i}
                className="mx-3 p-3 bg-dark text-light border-secondary d-flex flex-column justify-content-center align-items-center"
                style={{ minWidth: "200px", minHeight: "380px" }}
              >
                <div className="text-center mb-3">
                  <img
                    src={t.photo}
                    alt={t.name}
                    className="rounded-circle mb-2"
                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                  />
                  <h6 className="fw-bold mb-1">{t.name}</h6>
                  <div>
                    {[...Array(t.rating)].map((_, idx) => (
                      <BsStarFill key={idx} className="text-warning" />
                    ))}
                  </div>
                </div>
                <p className="text-center" style={{ fontSize: "0.85rem" }}>
                  {t.feedback}
                </p>
              </Card>
            ))}
          </Carousel>
        </div>
      </section>
      
    </div>
  );
}

export default Home;
