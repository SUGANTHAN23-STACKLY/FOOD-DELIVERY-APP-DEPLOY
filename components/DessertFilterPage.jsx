// src/components/DessertFilterPage.jsx

import React, { useState } from "react";

const DessertFilterPage = ({
  onBack,
  onCart,
  onProfile,
  onApply,
}) => {
  const [selectedSort, setSelectedSort] =
    useState(4);

  const [price, setPrice] =
    useState(50);

  const [selectedTags, setSelectedTags] =
    useState([
      "Cupcakes",
      "Chocolate",
    ]);

  const tags = [
    "Crepes",
    "Macarons",
    "Cupcakes",
    "Ice Cream",
    "Flan",
    "Cheesecake",
    "Chocolate",
    "Cakes",
    "Brownie",
  ];

  // TOGGLE TAG
  const toggleTag = (tag) => {
    if (
      selectedTags.includes(tag)
    ) {
      setSelectedTags(
        selectedTags.filter(
          (item) => item !== tag
        )
      );
    } else {
      setSelectedTags([
        ...selectedTags,
        tag,
      ]);
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        {/* BACK */}
        <button
          style={styles.backButton}
          onClick={onBack}
        >
          ←
        </button>

        {/* TITLE */}
        <h1 style={styles.title}>
          Filter
        </h1>

        {/* ICONS */}
        <div style={styles.headerIcons}>
          {/* CART */}
          <button
            style={styles.circleButton}
            onClick={onCart}
          >
            🛒
          </button>

          {/* PROFILE */}
          <button
            style={styles.circleButton}
            onClick={onProfile}
          >
            👤
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        {/* CATEGORY */}
        <h2 style={styles.heading}>
          Categories
        </h2>

        <div style={styles.categoryRow}>
          {/* SNACKS */}
          <div style={styles.categoryItem}>
            <div
              style={
                styles.disabledCategoryCircle
              }
            >
              🍜
            </div>

            <span
              style={
                styles.disabledCategoryText
              }
            >
              Snacks
            </span>
          </div>

          {/* MEAL */}
          <div style={styles.categoryItem}>
            <div
              style={
                styles.disabledCategoryCircle
              }
            >
              🍴
            </div>

            <span
              style={
                styles.disabledCategoryText
              }
            >
              Meal
            </span>
          </div>

          {/* VEGAN */}
          <div style={styles.categoryItem}>
            <div
              style={
                styles.disabledCategoryCircle
              }
            >
              🥦
            </div>

            <span
              style={
                styles.disabledCategoryText
              }
            >
              Vegan
            </span>
          </div>

          {/* DESSERT */}
          <div style={styles.categoryItem}>
            <div
              style={
                styles.activeCategoryCircle
              }
            >
              🧁
            </div>

            <span
              style={
                styles.activeCategoryText
              }
            >
              Dessert
            </span>
          </div>

          {/* DRINKS */}
          <div style={styles.categoryItem}>
            <div
              style={
                styles.disabledCategoryCircle
              }
            >
              🥤
            </div>

            <span
              style={
                styles.disabledCategoryText
              }
            >
              Drinks
            </span>
          </div>
        </div>

        {/* LINE */}
        <div style={styles.line}></div>

        {/* SORT */}
        <h2 style={styles.heading}>
          Sort by
        </h2>

        <div style={styles.sortRow}>
          <span style={styles.topRated}>
            Top Rated
          </span>

          {[1, 2, 3, 4, 5].map(
            (star) => (
              <button
                key={star}
                style={styles.starButton}
                onClick={() =>
                  setSelectedSort(star)
                }
              >
                <span
                  style={{
                    color:
                      star <=
                      selectedSort
                        ? "#F4511E"
                        : "#BDBDBD",

                    fontSize:
                      "clamp(18px,4vw,24px)",
                  }}
                >
                  ★
                </span>
              </button>
            )
          )}
        </div>

        {/* LINE */}
        <div style={styles.line}></div>

        {/* CATEGORY TAGS */}
        <p style={styles.smallTitle}>
          Categories
        </p>

        {/* TAGS */}
        <div style={styles.tagWrap}>
          {tags.map((tag) => (
            <button
              key={tag}
              style={{
                ...styles.tagButton,

                backgroundColor:
                  selectedTags.includes(
                    tag
                  )
                    ? "#F4511E"
                    : "#F6D6CA",

                color:
                  selectedTags.includes(
                    tag
                  )
                    ? "#FFFFFF"
                    : "#F4511E",
              }}
              onClick={() =>
                toggleTag(tag)
              }
            >
              {tag}
            </button>
          ))}
        </div>

        {/* LINE */}
        <div style={styles.line}></div>

        {/* PRICE */}
        <h2 style={styles.priceTitle}>
          Price
        </h2>

        {/* RANGE */}
        <div style={styles.sliderWrap}>
          <input
            type="range"
            min="1"
            max="100"
            value={price}
            onChange={(e) =>
              setPrice(
                e.target.value
              )
            }
            style={styles.slider}
          />
        </div>

        {/* PRICE ROW */}
        <div style={styles.priceRow}>
          <span>$1</span>
          <span>$10</span>
          <span>$50</span>
          <span>$100 &gt;</span>
        </div>

        {/* APPLY */}
        <div style={styles.applyWrap}>
          <button
            style={styles.applyButton}
            onClick={onApply}
          >
            Apply
          </button>
        </div>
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
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#E8C65B",
    display: "flex",
    flexDirection: "column",
    fontFamily:
      "Arial, sans-serif",
    overflowX: "hidden",
  },

  // HEADER
  header: {
    minHeight: "120px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    padding:
      "20px clamp(14px,4vw,20px)",
  },

  backButton: {
    position: "absolute",
    left: "16px",
    border: "none",
    background: "transparent",
    color: "#F4511E",
    fontSize:
      "clamp(24px,5vw,30px)",
    cursor: "pointer",
  },

  title: {
    color: "#FFFFFF",
    fontSize:
      "clamp(28px,8vw,42px)",
    fontWeight: "800",
    margin: 0,
  },

  headerIcons: {
    position: "absolute",
    right: "16px",
    display: "flex",
    gap: "8px",
  },

  circleButton: {
    width: "clamp(36px,10vw,42px)",
    height:
      "clamp(36px,10vw,42px)",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#FFFFFF",
    color: "#F4511E",
    fontSize:
      "clamp(16px,4vw,20px)",
    cursor: "pointer",
  },

  // CONTENT
  content: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "34px",
    borderTopRightRadius:
      "34px",
    padding:
      "22px clamp(16px,4vw,24px)",
    overflowY: "auto",
  },

  heading: {
    color: "#3A1F1F",
    fontSize:
      "clamp(24px,6vw,32px)",
    fontWeight: "700",
    marginBottom: "18px",
  },

  // CATEGORY
  categoryRow: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(70px,1fr))",
    gap: "16px",
  },

  categoryItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  activeCategoryCircle: {
    width: "clamp(52px,15vw,62px)",
    height:
      "clamp(52px,15vw,62px)",
    borderRadius: "50%",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize:
      "clamp(22px,6vw,28px)",
  },

  activeCategoryText: {
    marginTop: "8px",
    fontSize:
      "clamp(12px,3vw,14px)",
    color: "#F4511E",
    fontWeight: "700",
    textAlign: "center",
  },

  disabledCategoryCircle: {
    width: "clamp(52px,15vw,62px)",
    height:
      "clamp(52px,15vw,62px)",
    borderRadius: "50%",
    backgroundColor: "#EFE3B2",
    color: "#999999",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize:
      "clamp(22px,6vw,28px)",
  },

  disabledCategoryText: {
    marginTop: "8px",
    fontSize:
      "clamp(12px,3vw,14px)",
    color: "#999999",
    textAlign: "center",
  },

  // LINE
  line: {
    height: "1px",
    backgroundColor: "#E6C5B7",
    marginTop: "20px",
    marginBottom: "20px",
  },

  // SORT
  sortRow: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "6px",
  },

  topRated: {
    color: "#777",
    marginRight: "10px",
    fontSize:
      "clamp(14px,4vw,16px)",
  },

  starButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: "2px",
  },

  // TAGS
  smallTitle: {
    color: "#777",
    fontSize:
      "clamp(16px,4vw,18px)",
  },

  tagWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "14px",
  },

  tagButton: {
    border: "none",
    padding: "10px 16px",
    borderRadius: "20px",
    fontWeight: "600",
    cursor: "pointer",
    fontSize:
      "clamp(13px,3.5vw,15px)",
  },

  // PRICE
  priceTitle: {
    color: "#F4511E",
    fontSize:
      "clamp(24px,6vw,32px)",
    fontWeight: "700",
  },

  sliderWrap: {
    marginTop: "20px",
  },

  slider: {
    width: "100%",
    accentColor: "#F4511E",
  },

  priceRow: {
    display: "flex",
    justifyContent:
      "space-between",
    marginTop: "10px",
    color: "#555",
    fontSize:
      "clamp(13px,3.5vw,15px)",
  },

  // APPLY
  applyWrap: {
    marginTop: "50px",
    display: "flex",
    justifyContent: "center",
    paddingBottom: "20px",
  },

  applyButton: {
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    width: "100%",
    maxWidth: "320px",
    padding: "16px",
    borderRadius: "40px",
    fontSize:
      "clamp(20px,5vw,28px)",
    fontWeight: "700",
    cursor: "pointer",
  },

  // NAV
  bottomNav: {
    height: "68px",
    backgroundColor: "#F4511E",
    borderTopLeftRadius: "24px",
    borderTopRightRadius:
      "24px",
    display: "flex",
    justifyContent:
      "space-around",
    alignItems: "center",
    color: "#FFFFFF",
    fontSize:
      "clamp(22px,6vw,28px)",
    flexShrink: 0,
    paddingBottom:
      "env(safe-area-inset-bottom)",
  },
};

export default DessertFilterPage;