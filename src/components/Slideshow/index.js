import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

// ✅ StatCard: Animates CountUp every time it enters the viewport + shows icons
const StatCard = ({ stat, boxStyle }) => {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.3 });
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (inView) {
      setStart(false);
      const timer = setTimeout(() => setStart(true), 100);
      return () => clearTimeout(timer);
    }
  }, [inView]);

  return (
    <Col xs={6} md={3} className="mb-3" ref={ref}>
      <div
        className="text-center h-100"
        style={boxStyle}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <div className="mb-2">
          <i className={`bi ${stat.icon}`} style={{ fontSize: "2rem", color: "#ffc107" }}></i>
        </div>
        <h2 className="fw-bold">
          {start ? (
            <CountUp end={stat.end} duration={2.5} suffix={stat.suffix} />
          ) : (
            <>
              {stat.end}
              {stat.suffix}
            </>
          )}
        </h2>
        <p className="mb-0 fw-semibold">{stat.label}</p>
        <small>{stat.sub}</small>
      </div>
    </Col>
  );
};

const Slideshow = () => {
  const [text] = useTypewriter({
    words: [
      "Boost Your Online Presence 🌐",
      "Drive More Sales 🚀",
      "Build Your Brand 💼",
    ],
    loop: true,
    delaySpeed: 2000,
  });

  // ✅ Add paddingTop to shift content downward
  const backgroundStyle = {
    backgroundImage:
      "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
    position: "relative",
    animation: "zoomBg 10s infinite alternate ease-in-out",
     // <<< ✅ Control vertical shift here
  };

  const overlayStyle = {
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    height: "100%",
    width: "100%",
    position: "absolute",
    top: 0,
    left: 0,
  };

  const keyframesStyle = `
    @keyframes zoomBg {
      0% { background-size: 100%; }
      100% { background-size: 110%; }
    }
  `;

  const statBoxStyle = {
    background: "rgba(255,255,255,0.1)",
    borderRadius: "12px",
    padding: "20px",
    backdropFilter: "blur(5px)",
    color: "white",
    boxShadow: "0 0 15px rgba(0,0,0,0.2)",
    transition: "transform 0.3s ease",
    minHeight: "130px",
  };

  const stats = [
    {
      label: "Website Traffic",
      end: 120000,
      suffix: "+",
      sub: "Monthly Visits",
      icon: "bi-bar-chart-fill",
    },
    {
      label: "Leads Generated",
      end: 3500,
      suffix: "+",
      sub: "Per Month",
      icon: "bi-person-lines-fill",
    },
    {
      label: "Ad ROI",
      end: 5,
      suffix: "x",
      sub: "Return on Spend",
      icon: "bi-graph-up-arrow",
    },
    {
      label: "Client Retention",
      end: 97,
      suffix: "%",
      sub: "Yearly Avg.",
      icon: "bi-people-fill",
    },
  ];

  return (
    <>
      <style>{keyframesStyle}</style>
      <div style={backgroundStyle}> {/* ✅ Shifted down with paddingTop */}
        <div style={overlayStyle}>
          <Container className="h-100 d-flex flex-column justify-content-center text-center text-white">
            {/* Hero Section */}
            <Row className="justify-content-center">
              <Col md={10} lg={8}>
                <h1 className="display-4 fw-bold mb-3">
                  Powerful <span>Digital Marketing</span> Starts Here
                </h1>
                <h1 className="mb-4 fw-bold display-5" style={{ letterSpacing: "0.5px" }}>
                  <span className="text-warning">{text}</span>
                  <Cursor />
                </h1>
                <Button
                  variant="warning"
                  size="lg"
                  className="fw-semibold px-4 py-2 mb-4"
                  style={{ transition: "all 0.3s ease" }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "scale(1.1)";
                    e.currentTarget.style.boxShadow =
                      "0px 5px 20px rgba(255, 193, 7, 0.5)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  Get Started Now
                </Button>
              </Col>
            </Row>

            {/* Stats Section */}
            <Row className="mt-4 justify-content-center">
              {stats.map((stat, idx) => (
                <StatCard key={idx} stat={stat} boxStyle={statBoxStyle} />
              ))}
            </Row>
          </Container>
        </div>
      </div>
    </>
  );
};

export default Slideshow;
