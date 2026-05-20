// src/components/CancelOrderPage.jsx

import React, {
  useState,
  useEffect,
} from "react";

const CancelOrderPage = ({
  onBack,
  onSubmit,
}) => {
  const [selectedReason, setSelectedReason] =
    useState("");

  const [otherReason, setOtherReason] =
    useState("");

  const [isSubmitted, setIsSubmitted] =
    useState(false);

  // MOBILE RESPONSIVE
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

  const reasons = [
    "Food delivery is taking too long",
    "Ordered wrong item",
    "Need to change delivery address",
    "Found cheaper elsewhere",
    "Changed my mind",
  ];

  // SUBMIT
  const handleSubmit = () => {
    const reason =
      selectedReason === "Others"
        ? otherReason
        : selectedReason;

    if (!reason.trim()) {
      alert(
        "Please select a reason"
      );
      return;
    }

    setIsSubmitted(true);

    setTimeout(() => {
      onSubmit();
    }, 2000);
  };

  // SUCCESS SCREEN
  if (isSubmitted) {
    return (
      <div style={styles.successPage}>
        {/* HEADER */}
        <div
          style={{
            ...styles.header,
            height: isMobile
              ? "16vh"
              : "22vh",
          }}
        >
          <button
            style={
              styles.backButton
            }
            onClick={onBack}
          >
            ←
          </button>
        </div>

        {/* SUCCESS CONTENT */}
        <div
          style={
            styles.successContainer
          }
        >
          {/* ICON */}
          <div
            style={{
              ...styles.circle,
              width: isMobile
                ? "110px"
                : "140px",
              height: isMobile
                ? "110px"
                : "140px",
            }}
          >
            <div
              style={{
                ...styles.smallDot,
                top: isMobile
                  ? "38px"
                  : "52px",
                left: isMobile
                  ? "20px"
                  : "28px",
              }}
            ></div>
          </div>

          {/* TITLE */}
          <h1
            style={{
              ...styles.successTitle,
              fontSize: isMobile
                ? "30px"
                : "42px",
            }}
          >
            Order Cancelled!
          </h1>

          {/* SUBTITLE */}
          <p
            style={{
              ...styles.successText,
              fontSize: isMobile
                ? "18px"
                : "24px",
            }}
          >
            Your order has been
            successfully cancelled
          </p>

          {/* SUPPORT TEXT */}
          <p
            style={{
              ...styles.supportText,
              fontSize: isMobile
                ? "15px"
                : "18px",
            }}
          >
            If you have any question
            reach directly to our
            customer support
          </p>
        </div>

        {/* NAV */}
        <div style={styles.bottomNav}>
          <span>⌂</span>
          <span>⌘</span>
          <span>♡</span>
          <span>☰</span>
          <span>◉</span>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div
        style={{
          ...styles.header,
          height: isMobile
            ? "16vh"
            : "22vh",
        }}
      >
        <button
          style={styles.backButton}
          onClick={onBack}
        >
          ←
        </button>

        <h1
          style={{
            ...styles.headerTitle,
            fontSize: isMobile
              ? "28px"
              : "36px",
          }}
        >
          Cancel Order
        </h1>
      </div>

      {/* CARD */}
      <div
        style={{
          ...styles.card,
          padding: isMobile
            ? "22px 18px"
            : "28px 22px",
        }}
      >
        {/* DESCRIPTION */}
        <p
          style={{
            ...styles.description,
            fontSize: isMobile
              ? "14px"
              : "15px",
          }}
        >
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
          Praesent pellentesque congue
          lorem, vel tincidunt tortor.
        </p>

        {/* REASONS */}
        {reasons.map(
          (reason, index) => (
            <div
              key={index}
              style={
                styles.reasonItem
              }
              onClick={() =>
                setSelectedReason(
                  reason
                )
              }
            >
              <span
                style={{
                  ...styles.reasonText,
                  fontSize:
                    isMobile
                      ? "14px"
                      : "15px",
                }}
              >
                {reason}
              </span>

              <div
                style={{
                  ...styles.radioOuter,
                  ...(selectedReason ===
                  reason
                    ? styles.radioActive
                    : {}),
                }}
              >
                {selectedReason ===
                  reason && (
                  <div
                    style={
                      styles.radioInner
                    }
                  ></div>
                )}
              </div>
            </div>
          )
        )}

        {/* OTHERS */}
        <div style={styles.otherSection}>
          <p
            style={{
              ...styles.otherTitle,
              fontSize: isMobile
                ? "16px"
                : "18px",
            }}
          >
            Others
          </p>

          <textarea
            placeholder="Others reason..."
            style={{
              ...styles.textArea,
              minHeight: isMobile
                ? "100px"
                : "120px",
              fontSize: isMobile
                ? "14px"
                : "15px",
            }}
            value={otherReason}
            onChange={(e) => {
              setOtherReason(
                e.target.value
              );

              setSelectedReason(
                "Others"
              );
            }}
          />
        </div>

        {/* SUBMIT */}
        <button
          style={{
            ...styles.submitButton,
            fontSize: isMobile
              ? "18px"
              : "22px",
            padding: isMobile
              ? "14px"
              : "16px",
          }}
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>

      {/* NAV */}
      <div style={styles.bottomNav}>
        <span>⌂</span>
        <span>⌘</span>
        <span>♡</span>
        <span>☰</span>
        <span>◉</span>
      </div>
    </div>
  );
};

const styles = {
  // PAGE
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#E8C65B",
    display: "flex",
    flexDirection: "column",
    fontFamily: "Arial, sans-serif",
    overflowX: "hidden",
  },

  // SUCCESS PAGE
  successPage: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#E8C65B",
    display: "flex",
    flexDirection: "column",
    fontFamily: "Arial, sans-serif",
    overflowX: "hidden",
  },

  // HEADER
  header: {
    minHeight: "120px",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "0 16px",
  },

  backButton: {
    position: "absolute",
    left: "18px",
    top: "50%",
    transform: "translateY(-50%)",
    border: "none",
    background: "transparent",
    fontSize: "30px",
    color: "#F4511E",
    cursor: "pointer",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontWeight: "800",
    margin: 0,
    textAlign: "center",
  },

  // CARD
  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius: "40px",
    boxSizing: "border-box",
  },

  description: {
    color: "#555",
    lineHeight: "1.6",
    marginBottom: "24px",
  },

  reasonItem: {
    minHeight: "68px",
    borderTop:
      "1px solid #E8B8A9",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
  },

  reasonText: {
    color: "#3A1F1F",
    fontWeight: "600",
    flex: 1,
  },

  // RADIO
  radioOuter: {
    width: "24px",
    height: "24px",
    minWidth: "24px",
    borderRadius: "50%",
    border: "2px solid #F4511E",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  radioActive: {
    borderColor: "#F4511E",
  },

  radioInner: {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    backgroundColor: "#F4511E",
  },

  // OTHER
  otherSection: {
    marginTop: "20px",
  },

  otherTitle: {
    marginBottom: "12px",
    color: "#3A1F1F",
    fontWeight: "700",
  },

  textArea: {
    width: "100%",
    borderRadius: "20px",
    border: "none",
    backgroundColor: "#E8DDA8",
    padding: "18px",
    outline: "none",
    resize: "none",
    boxSizing: "border-box",
  },

  // BUTTON
  submitButton: {
    width: "100%",
    marginTop: "30px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontWeight: "700",
    cursor: "pointer",
  },

  // SUCCESS
  successContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
    textAlign: "center",
  },

  circle: {
    borderRadius: "50%",
    border: "8px solid #F4511E",
    position: "relative",
    marginTop: "20px",
  },

  smallDot: {
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    backgroundColor: "#F4511E",
    position: "absolute",
  },

  successTitle: {
    marginTop: "35px",
    color: "#2B0B0B",
    fontWeight: "800",
    marginBottom: "12px",
    textAlign: "center",
  },

  successText: {
    color: "#2B0B0B",
    fontWeight: "600",
    lineHeight: "1.4",
    maxWidth: "320px",
    textAlign: "center",
  },

  supportText: {
    marginTop: "auto",
    marginBottom: "30px",
    color: "#2B0B0B",
    fontWeight: "600",
    lineHeight: "1.4",
    maxWidth: "320px",
    textAlign: "center",
  },

  // NAV
  bottomNav: {
    height: "70px",
    backgroundColor: "#F4511E",
    borderTopLeftRadius: "28px",
    borderTopRightRadius: "28px",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    color: "#FFFFFF",
    fontSize: "26px",
    flexShrink: 0,
  },
};

export default CancelOrderPage;