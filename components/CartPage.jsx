// src/components/CartPage.jsx

import React, {
  useEffect,
  useState,
} from "react";

const CartPage = ({
  onBack,
  cartItems,
  onCheckout,
}) => {
  // LOCAL ITEMS
  const [items, setItems] =
    useState([]);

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

  // LOAD CART ITEMS
  useEffect(() => {
    const updatedItems =
      cartItems.map((item) => ({
        ...item,
        quantity:
          item.quantity || 1,
      }));

    setItems(updatedItems);
  }, [cartItems]);

  // INCREASE QUANTITY
  const increaseQty = (
    index
  ) => {
    const updated = [...items];

    updated[index].quantity += 1;

    setItems(updated);
  };

  // DECREASE QUANTITY
  const decreaseQty = (
    index
  ) => {
    const updated = [...items];

    if (
      updated[index].quantity >
      1
    ) {
      updated[index].quantity -= 1;
    }

    setItems(updated);
  };

  // SUBTOTAL
  const subtotal =
    items.reduce(
      (total, item) => {
        const price = Number(
          item.price.replace(
            "$",
            ""
          )
        );

        return (
          total +
          price * item.quantity
        );
      },
      0
    );

  const tax = 5;
  const delivery = 3;

  // TOTAL
  const total =
    subtotal + tax + delivery;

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
        <div
          style={{
            ...styles.titleRow,
            flexDirection:
              isMobile
                ? "column"
                : "row",
            gap: isMobile
              ? "10px"
              : "16px",
          }}
        >
          <div
            style={{
              ...styles.cartIcon,
              width: isMobile
                ? "52px"
                : "60px",
              height: isMobile
                ? "52px"
                : "60px",
              fontSize: isMobile
                ? "28px"
                : "32px",
            }}
          >
            🛒
          </div>

          <h1
            style={{
              ...styles.title,
              fontSize: isMobile
                ? "34px"
                : "46px",
            }}
          >
            Cart
          </h1>
        </div>
      </div>

      {/* LINE */}
      <div style={styles.line}></div>

      {/* ITEM COUNT */}
      <p
        style={{
          ...styles.itemCount,
          fontSize: isMobile
            ? "16px"
            : "20px",
        }}
      >
        You have {items.length} items
        in the cart
      </p>

      {/* ITEMS */}
      <div style={styles.itemsBox}>
        {items.map(
          (item, index) => (
            <div key={index}>
              {/* ITEM */}
              <div
                style={{
                  ...styles.cartItem,
                  flexDirection:
                    isMobile
                      ? "column"
                      : "row",
                }}
              >
                {/* TOP */}
                <div
                  style={
                    styles.topSection
                  }
                >
                  {/* IMAGE */}
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      ...styles.foodImage,
                      width: isMobile
                        ? "80px"
                        : "90px",
                      height: isMobile
                        ? "80px"
                        : "90px",
                    }}
                  />

                  {/* CENTER */}
                  <div
                    style={
                      styles.centerInfo
                    }
                  >
                    {/* NAME */}
                    <h2
                      style={{
                        ...styles.foodName,
                        fontSize:
                          isMobile
                            ? "18px"
                            : "24px",
                      }}
                    >
                      {item.name}
                    </h2>

                    {/* PRICE */}
                    <p
                      style={{
                        ...styles.foodPrice,
                        fontSize:
                          isMobile
                            ? "18px"
                            : "22px",
                      }}
                    >
                      {item.price}
                    </p>
                  </div>
                </div>

                {/* RIGHT */}
                <div
                  style={{
                    ...styles.rightInfo,
                    alignItems:
                      isMobile
                        ? "flex-start"
                        : "flex-end",
                    marginTop:
                      isMobile
                        ? "12px"
                        : "0",
                  }}
                >
                  {/* DATE */}
                  <p
                    style={
                      styles.dateText
                    }
                  >
                    {item.date}
                  </p>

                  {/* TIME */}
                  <p
                    style={
                      styles.timeText
                    }
                  >
                    {item.time}
                  </p>

                  {/* QTY */}
                  <div
                    style={
                      styles.qtyRow
                    }
                  >
                    {/* MINUS */}
                    <button
                      style={
                        styles.qtyButton
                      }
                      onClick={() =>
                        decreaseQty(
                          index
                        )
                      }
                    >
                      −
                    </button>

                    {/* QTY */}
                    <span
                      style={
                        styles.qtyText
                      }
                    >
                      {
                        item.quantity
                      }
                    </span>

                    {/* PLUS */}
                    <button
                      style={
                        styles.qtyButton
                      }
                      onClick={() =>
                        increaseQty(
                          index
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* LINE */}
              <div
                style={
                  styles.itemLine
                }
              ></div>
            </div>
          )
        )}
      </div>

      {/* PRICE */}
      <div style={styles.priceBox}>
        {/* SUBTOTAL */}
        <div style={styles.row}>
          <span
            style={{
              ...styles.label,
              fontSize: isMobile
                ? "18px"
                : "22px",
            }}
          >
            Subtotal
          </span>

          <span
            style={{
              ...styles.value,
              fontSize: isMobile
                ? "18px"
                : "22px",
            }}
          >
            $
            {subtotal.toFixed(
              2
            )}
          </span>
        </div>

        {/* TAX */}
        <div style={styles.row}>
          <span
            style={{
              ...styles.label,
              fontSize: isMobile
                ? "18px"
                : "22px",
            }}
          >
            Tax and Fees
          </span>

          <span
            style={{
              ...styles.value,
              fontSize: isMobile
                ? "18px"
                : "22px",
            }}
          >
            ${tax.toFixed(2)}
          </span>
        </div>

        {/* DELIVERY */}
        <div style={styles.row}>
          <span
            style={{
              ...styles.label,
              fontSize: isMobile
                ? "18px"
                : "22px",
            }}
          >
            Delivery
          </span>

          <span
            style={{
              ...styles.value,
              fontSize: isMobile
                ? "18px"
                : "22px",
            }}
          >
            $
            {delivery.toFixed(
              2
            )}
          </span>
        </div>

        {/* DOTTED */}
        <div style={styles.dotted}>
          ............................
        </div>

        {/* TOTAL */}
        <div style={styles.row}>
          <span
            style={{
              ...styles.totalLabel,
              fontSize: isMobile
                ? "24px"
                : "28px",
            }}
          >
            Total
          </span>

          <span
            style={{
              ...styles.totalValue,
              fontSize: isMobile
                ? "24px"
                : "28px",
            }}
          >
            ${total.toFixed(2)}
          </span>
        </div>
      </div>

      {/* CHECKOUT */}
      <div
        style={
          styles.checkoutBox
        }
      >
        <button
          style={{
            ...styles.checkoutButton,
            fontSize: isMobile
              ? "22px"
              : "28px",
            padding: isMobile
              ? "14px 36px"
              : "16px 50px",
            width: isMobile
              ? "100%"
              : "auto",
          }}
          onClick={() =>
            onCheckout(items)
          }
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

const styles = {
  // PAGE
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#F4511E",
    padding: "20px",
    boxSizing: "border-box",
    fontFamily:
      "Arial, sans-serif",
    overflowX: "hidden",
  },

  // HEADER
  header: {
    marginTop: "10px",
  },

  // BACK
  backButton: {
    border: "none",
    background: "transparent",
    color: "#FFFFFF",
    fontSize: "34px",
    cursor: "pointer",
  },

  // TITLE ROW
  titleRow: {
    display: "flex",
    justifyContent:
      "center",
    alignItems: "center",
    marginTop: "10px",
  },

  // ICON
  cartIcon: {
    borderRadius: "50%",
    backgroundColor: "#FFFFFF",
    display: "flex",
    justifyContent:
      "center",
    alignItems: "center",
  },

  // TITLE
  title: {
    color: "#FFFFFF",
    fontWeight: "800",
    margin: 0,
  },

  // LINE
  line: {
    width: "100%",
    height: "2px",
    backgroundColor: "#F7D36A",
    marginTop: "30px",
  },

  // COUNT
  itemCount: {
    color: "#FFFFFF",
    marginTop: "24px",
    fontWeight: "600",
  },

  // ITEMS
  itemsBox: {
    marginTop: "20px",
  },

  cartItem: {
    display: "flex",
    gap: "14px",
  },

  topSection: {
    display: "flex",
    gap: "14px",
    flex: 1,
  },

  // IMAGE
  foodImage: {
    borderRadius: "20px",
    objectFit: "cover",
  },

  // CENTER
  centerInfo: {
    flex: 1,
  },

  foodName: {
    color: "#FFFFFF",
    fontWeight: "700",
    margin: 0,
    lineHeight: "1.3",
  },

  foodPrice: {
    color: "#FFE082",
    marginTop: "8px",
    fontWeight: "600",
  },

  // RIGHT
  rightInfo: {
    display: "flex",
    flexDirection: "column",
  },

  // DATE
  dateText: {
    color: "#FFFFFF",
    margin: 0,
    fontSize: "14px",
  },

  // TIME
  timeText: {
    color: "#FFFFFF",
    marginTop: "4px",
    fontSize: "14px",
  },

  // QTY
  qtyRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "10px",
  },

  qtyButton: {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#FFFFFF",
    color: "#F4511E",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
  },

  qtyText: {
    color: "#FFFFFF",
    fontSize: "18px",
    fontWeight: "700",
  },

  // ITEM LINE
  itemLine: {
    width: "100%",
    height: "2px",
    backgroundColor:
      "rgba(255,255,255,0.4)",
    marginTop: "18px",
    marginBottom: "18px",
  },

  // PRICE
  priceBox: {
    marginTop: "40px",
  },

  row: {
    display: "flex",
    justifyContent:
      "space-between",
    marginBottom: "18px",
    gap: "10px",
  },

  label: {
    color: "#FFFFFF",
  },

  value: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  dotted: {
    color: "#FFFFFF",
    letterSpacing: "3px",
    marginBottom: "18px",
    overflow: "hidden",
  },

  totalLabel: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  totalValue: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  // CHECKOUT
  checkoutBox: {
    display: "flex",
    justifyContent:
      "center",
    marginTop: "40px",
    marginBottom: "30px",
  },

  checkoutButton: {
    border: "none",
    backgroundColor: "#E8C65B",
    color: "#F4511E",
    fontWeight: "700",
    borderRadius: "40px",
    cursor: "pointer",
  },
};

export default CartPage;