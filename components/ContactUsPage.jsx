// src/components/ContactUsPage.jsx

import React, {
  useState,
  useEffect,
} from "react";

// ICONS
import customerServiceIcon from "../assets/customerservice.png";
import websiteIcon from "../assets/website.png";
import whatsappIcon from "../assets/whatsapp.png";
import facebookIcon from "../assets/facebook.png";
import instagramIcon from "../assets/instagram.png";
import arrowIcon from "../assets/arrow.png";

const ContactUsPage = ({
  onBack,
}) => {
  const [activeTab, setActiveTab] =
    useState("contact");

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

  // CONTACT ITEMS
  const contactItems = [
    {
      icon: customerServiceIcon,
      title: "Customer service",
    },

    {
      icon: websiteIcon,
      title: "Website",
    },

    {
      icon: whatsappIcon,
      title: "Whatsapp",
    },

    {
      icon: facebookIcon,
      title: "Facebook",
    },

    {
      icon: instagramIcon,
      title: "Instagram",
    },
  ];

  // FAQ ITEMS
  const faqItems = [
    "How to place order?",
    "How to cancel order?",
    "How to add payment?",
    "How to track order?",
    "How to contact driver?",
  ];

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div
        style={{
          ...styles.header,
          height: isMobile
            ? "110px"
            : "20vh",
        }}
      >
        <button
          style={{
            ...styles.backButton,
            fontSize: isMobile
              ? "26px"
              : "30px",
          }}
          onClick={onBack}
        >
          ←
        </button>

        <h1
          style={{
            ...styles.headerTitle,
            fontSize: isMobile
              ? "28px"
              : "42px",
          }}
        >
          Contact Us
        </h1>
      </div>

      {/* MAIN CARD */}
      <div
        style={{
          ...styles.card,
          padding: isMobile
            ? "20px 16px"
            : "30px 24px",
        }}
      >
        {/* TABS */}
        <div
          style={{
            ...styles.tabs,
            gap: isMobile
              ? "10px"
              : "14px",
          }}
        >
          {/* FAQ BUTTON */}
          <button
            style={{
              ...styles.tabButton,
              backgroundColor:
                activeTab === "faq"
                  ? "#F4511E"
                  : "#F6D6CA",

              color:
                activeTab === "faq"
                  ? "#FFFFFF"
                  : "#F4511E",

              fontSize: isMobile
                ? "15px"
                : "18px",

              padding: isMobile
                ? "12px"
                : "14px",
            }}
            onClick={() =>
              setActiveTab("faq")
            }
          >
            FAQ
          </button>

          {/* CONTACT BUTTON */}
          <button
            style={{
              ...styles.tabButton,
              backgroundColor:
                activeTab ===
                "contact"
                  ? "#F4511E"
                  : "#F6D6CA",

              color:
                activeTab ===
                "contact"
                  ? "#FFFFFF"
                  : "#F4511E",

              fontSize: isMobile
                ? "15px"
                : "18px",

              padding: isMobile
                ? "12px"
                : "14px",
            }}
            onClick={() =>
              setActiveTab(
                "contact"
              )
            }
          >
            Contact Us
          </button>
        </div>

        {/* FAQ SECTION */}
        {activeTab === "faq" && (
          <div>
            {faqItems.map(
              (
                item,
                index
              ) => (
                <button
                  key={index}
                  style={{
                    ...styles.item,
                    minHeight:
                      isMobile
                        ? "70px"
                        : "90px",
                  }}
                >
                  <h3
                    style={{
                      ...styles.itemTitle,
                      fontSize:
                        isMobile
                          ? "15px"
                          : "18px",
                    }}
                  >
                    {item}
                  </h3>

                  <img
                    src={arrowIcon}
                    alt="arrow"
                    style={{
                      ...styles.arrowImage,
                      width: isMobile
                        ? "16px"
                        : "20px",
                      height:
                        isMobile
                          ? "16px"
                          : "20px",
                    }}
                  />
                </button>
              )
            )}
          </div>
        )}

        {/* CONTACT SECTION */}
        {activeTab ===
          "contact" && (
          <div>
            {contactItems.map(
              (
                item,
                index
              ) => (
                <button
                  key={index}
                  style={{
                    ...styles.item,
                    minHeight:
                      isMobile
                        ? "78px"
                        : "90px",
                  }}
                >
                  {/* LEFT SIDE */}
                  <div
                    style={{
                      ...styles.left,
                      gap: isMobile
                        ? "12px"
                        : "18px",
                    }}
                  >
                    {/* ICON */}
                    <div
                      style={{
                        ...styles.iconWrapper,
                        width: isMobile
                          ? "48px"
                          : "58px",
                        height:
                          isMobile
                            ? "48px"
                            : "58px",
                      }}
                    >
                      <img
                        src={
                          item.icon
                        }
                        alt={
                          item.title
                        }
                        style={{
                          ...styles.iconImage,
                          width:
                            isMobile
                              ? "22px"
                              : "28px",
                          height:
                            isMobile
                              ? "22px"
                              : "28px",
                        }}
                      />
                    </div>

                    {/* TITLE */}
                    <h3
                      style={{
                        ...styles.itemTitle,
                        fontSize:
                          isMobile
                            ? "15px"
                            : "18px",
                      }}
                    >
                      {
                        item.title
                      }
                    </h3>
                  </div>

                  {/* ARROW */}
                  <img
                    src={arrowIcon}
                    alt="arrow"
                    style={{
                      ...styles.arrowImage,
                      width: isMobile
                        ? "16px"
                        : "20px",
                      height:
                        isMobile
                          ? "16px"
                          : "20px",
                    }}
                  />
                </button>
              )
            )}
          </div>
        )}
      </div>

      {/* BOTTOM NAV */}
      <div
        style={{
          ...styles.bottomNav,
          height: isMobile
            ? "65px"
            : "72px",
          fontSize: isMobile
            ? "22px"
            : "28px",
        }}
      >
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
    overflow: "hidden",
    fontFamily:
      "Arial, sans-serif",
  },

  // HEADER
  header: {
    minHeight: "110px",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "0 16px",
    boxSizing: "border-box",
  },

  // BACK BUTTON
  backButton: {
    position: "absolute",
    left: "16px",
    top: "50%",
    transform: "translateY(-50%)",
    border: "none",
    background: "transparent",
    color: "#F4511E",
    cursor: "pointer",
  },

  // TITLE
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
    borderTopRightRadius:
      "40px",
    boxSizing: "border-box",
    overflowY: "auto",
  },

  // TABS
  tabs: {
    display: "flex",
    marginBottom: "24px",
  },

  tabButton: {
    flex: 1,
    borderRadius: "40px",
    border: "none",
    fontWeight: "700",
    cursor: "pointer",
  },

  // ITEM
  item: {
    width: "100%",
    border: "none",
    borderBottom:
      "1px solid #D9D9D9",
    background: "transparent",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    padding: "0",
    cursor: "pointer",
  },

  // LEFT SIDE
  left: {
    display: "flex",
    alignItems: "center",
    flex: 1,
    minWidth: 0,
  },

  // ICON WRAPPER
  iconWrapper: {
    borderRadius: "50%",
    border:
      "2px solid #F4511E",
    backgroundColor: "#FFFFFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },

  // ICON IMAGE
  iconImage: {
    objectFit: "contain",
  },

  // TITLE
  itemTitle: {
    margin: 0,
    color: "#3A1F1F",
    fontWeight: "700",
    textAlign: "left",
    lineHeight: "1.4",
    wordBreak: "break-word",
  },

  // ARROW
  arrowImage: {
    objectFit: "contain",
    flexShrink: 0,
  },

  // BOTTOM NAV
  bottomNav: {
    backgroundColor: "#F4511E",
    borderTopLeftRadius: "28px",
    borderTopRightRadius:
      "28px",
    display: "flex",
    justifyContent:
      "space-around",
    alignItems: "center",
    color: "#FFFFFF",
    flexShrink: 0,
  },
};

export default ContactUsPage;