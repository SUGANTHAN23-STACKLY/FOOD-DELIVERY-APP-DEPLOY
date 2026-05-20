import React, {
  useState,
  useEffect,
} from "react";

import coffeeImage from "../assets/coffee.png";

const CoffeePage = ({
  onNext,
  onSkip,
}) => {
  // RESPONSIVE
  const [isMobile, setIsMobile] =
    useState(
      window.innerWidth <= 768
    );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(
        window.innerWidth <= 768
      );
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  return (
    <div style={styles.page}>
      {/* IMAGE */}
      <div
        style={{
          ...styles.imageContainer,
          height: isMobile
            ? "50vh"
            : "58vh",
        }}
      >
        <img
          src={coffeeImage}
          alt="Coffee"
          style={styles.image}
        />

        {/* SKIP */}
        <button
          type="button"
          style={{
            ...styles.skipButton,
            fontSize: isMobile
              ? "16px"
              : "18px",
          }}
          onClick={onSkip}
        >
          Skip →
        </button>
      </div>

      {/* CARD */}
      <div
        style={{
          ...styles.card,
          padding: isMobile
            ? "24px 18px 35px"
            : "30px 24px 40px",
        }}
      >
        {/* ICON */}
        <div
          style={{
            ...styles.iconWrapper,
            fontSize: isMobile
              ? "34px"
              : "40px",
          }}
        >
          ☕
        </div>

        {/* TITLE */}
        <h1
          style={{
            ...styles.title,
            fontSize: isMobile
              ? "26px"
              : "32px",
          }}
        >
          Fresh Coffee
        </h1>

        {/* DESCRIPTION */}
        <p
          style={{
            ...styles.description,
            fontSize: isMobile
              ? "14px"
              : "15px",
            maxWidth: isMobile
              ? "100%"
              : "320px",
          }}
        >
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit,
          sed do eiusmod tempor
          incididunt ut labore et
          dolore magna.
        </p>

        {/* INDICATORS */}
        <div
          style={
            styles.indicatorWrapper
          }
        >
          <div
            style={styles.lightDot}
          ></div>

          <div
            style={styles.lightDot}
          ></div>

          <div
            style={styles.activeDot}
          ></div>
        </div>

        {/* BUTTON */}
        <button
          type="button"
          style={{
            ...styles.nextButton,
            fontSize: isMobile
              ? "18px"
              : "20px",
            padding: isMobile
              ? "14px"
              : "15px",
            maxWidth: isMobile
              ? "100%"
              : "250px",
          }}
          onClick={onNext}
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#F4511E",
    display: "flex",
    flexDirection: "column",
    overflowX: "hidden",
    fontFamily:
      "Arial, sans-serif",
  },

  imageContainer: {
    position: "relative",
    width: "100%",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },

  skipButton: {
    position: "absolute",
    top: "18px",
    right: "18px",
    border: "none",
    background: "transparent",
    color: "#FFFFFF",
    fontWeight: "700",
    cursor: "pointer",
  },

  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "38px",
    borderTopRightRadius: "38px",
    marginTop: "-25px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxSizing: "border-box",
  },

  iconWrapper: {
    marginBottom: "12px",
  },

  title: {
    color: "#F4511E",
    fontWeight: "800",
    margin: 0,
    textAlign: "center",
  },

  description: {
    marginTop: "18px",
    textAlign: "center",
    color: "#333",
    lineHeight: "1.7",
  },

  indicatorWrapper: {
    display: "flex",
    gap: "8px",
    marginTop: "28px",
  },

  lightDot: {
    width: "20px",
    height: "4px",
    borderRadius: "10px",
    backgroundColor: "#E8D89A",
  },

  activeDot: {
    width: "20px",
    height: "4px",
    borderRadius: "10px",
    backgroundColor: "#F4511E",
  },

  nextButton: {
    marginTop: "34px",
    width: "100%",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default CoffeePage;