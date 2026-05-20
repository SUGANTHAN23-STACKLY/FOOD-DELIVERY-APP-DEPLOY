// src/components/ConfirmOrderPage.jsx

import React, {
  useState,
  useEffect,
} from "react";

const ConfirmOrderPage = ({
  onBack,
  cartItems,
  setCartItems,
  onPlaceOrder,
}) => {
  // LOCAL ITEMS
  const [items, setItems] =
    useState(cartItems);

  // RESPONSIVE
  const [isMobile, setIsMobile] =
    useState(
      window.innerWidth <= 768
    );

  // ADDRESS EDIT
  const [isEditing, setIsEditing] =
    useState(false);

  // ADDRESS
  const [
    shippingAddress,
    setShippingAddress,
  ] = useState(
    "778 Locust View Drive Oakland, CA"
  );

  // RESPONSIVE EFFECT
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

  // UPDATE ITEMS
  useEffect(() => {
    setItems(cartItems);
  }, [cartItems]);

  // REMOVE ITEM
  const removeItem = (
    indexToRemove
  ) => {
    const updatedItems =
      items.filter(
        (_, index) =>
          index !==
          indexToRemove
      );

    setItems(updatedItems);

    if (setCartItems) {
      setCartItems(
        updatedItems
      );
    }
  };

  // INCREASE QTY
  const increaseQty = (
    index
  ) => {
    const updatedItems = [
      ...items,
    ];

    updatedItems[
      index
    ].quantity += 1;

    setItems(updatedItems);

    if (setCartItems) {
      setCartItems(
        updatedItems
      );
    }
  };

  // DECREASE QTY
  const decreaseQty = (
    index
  ) => {
    const updatedItems = [
      ...items,
    ];

    if (
      updatedItems[index]
        .quantity > 1
    ) {
      updatedItems[
        index
      ].quantity -= 1;
    }

    setItems(updatedItems);

    if (setCartItems) {
      setCartItems(
        updatedItems
      );
    }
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
          price *
            item.quantity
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
      <div
        style={{
          ...styles.header,
          height: isMobile
            ? "110px"
            : "140px",
        }}
      >
        {/* BACK */}
        <button
          style={styles.backButton}
          onClick={onBack}
        >
          ←
        </button>

        {/* TITLE */}
        <h1
          style={{
            ...styles.title,
            fontSize: isMobile
              ? "28px"
              : "40px",
          }}
        >
          Confirm Order
        </h1>
      </div>

      {/* CONTENT */}
      <div
        style={{
          ...styles.content,
          padding: isMobile
            ? "18px"
            : "24px",
        }}
      >
        {/* SHIPPING ADDRESS */}
        <div style={styles.addressRow}>
          <div
            style={
              styles.addressLeft
            }
          >
            <h2
              style={{
                ...styles.addressTitle,
                fontSize:
                  isMobile
                    ? "18px"
                    : "22px",
              }}
            >
              Shipping Address
            </h2>

            {/* EDIT */}
            <button
              style={
                styles.iconButton
              }
              onClick={() =>
                setIsEditing(
                  !isEditing
                )
              }
            >
              {isEditing
                ? "✓"
                : "✎"}
            </button>
          </div>
        </div>

        {/* ADDRESS */}
        {isEditing ? (
          <textarea
            value={
              shippingAddress
            }
            onChange={(e) =>
              setShippingAddress(
                e.target.value
              )
            }
            style={
              styles.addressInput
            }
          />
        ) : (
          <div
            style={
              styles.addressBox
            }
          >
            {shippingAddress}
          </div>
        )}

        {/* SUMMARY */}
        <div style={styles.summaryRow}>
          <h2
            style={{
              ...styles.summaryTitle,
              fontSize:
                isMobile
                  ? "18px"
                  : "22px",
            }}
          >
            Order Summary
          </h2>
        </div>

        {/* EMPTY CART */}
        {items.length ===
          0 && (
          <div
            style={
              styles.emptyBox
            }
          >
            No items available
          </div>
        )}

        {/* ITEMS */}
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
                    <h3
                      style={{
                        ...styles.foodName,
                        fontSize:
                          isMobile
                            ? "18px"
                            : "22px",
                      }}
                    >
                      {item.name}
                    </h3>

                    {/* DATE */}
                    <p
                      style={
                        styles.dateText
                      }
                    >
                      {item.date} •{" "}
                      {item.time}
                    </p>

                    {/* CANCEL */}
                    <button
                      style={
                        styles.cancelButton
                      }
                      onClick={() =>
                        removeItem(
                          index
                        )
                      }
                    >
                      Cancel Order
                    </button>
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
                  }}
                >
                  {/* DELETE */}
                  <button
                    style={
                      styles.deleteButton
                    }
                    onClick={() =>
                      removeItem(
                        index
                      )
                    }
                  >
                    🗑
                  </button>

                  {/* PRICE */}
                  <p
                    style={{
                      ...styles.price,
                      fontSize:
                        isMobile
                          ? "20px"
                          : "24px",
                    }}
                  >
                    {item.price}
                  </p>

                  {/* COUNT */}
                  <p
                    style={
                      styles.itemCount
                    }
                  >
                    {
                      item.quantity
                    }{" "}
                    items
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
                  styles.line
                }
              ></div>
            </div>
          )
        )}

        {/* PRICE DETAILS */}
        {items.length >
          0 && (
          <div
            style={
              styles.priceBox
            }
          >
            {/* SUBTOTAL */}
            <div
              style={
                styles.row
              }
            >
              <span
                style={{
                  ...styles.label,
                  fontSize:
                    isMobile
                      ? "18px"
                      : "22px",
                }}
              >
                Subtotal
              </span>

              <span
                style={{
                  ...styles.value,
                  fontSize:
                    isMobile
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
            <div
              style={
                styles.row
              }
            >
              <span
                style={{
                  ...styles.label,
                  fontSize:
                    isMobile
                      ? "18px"
                      : "22px",
                }}
              >
                Tax and Fees
              </span>

              <span
                style={{
                  ...styles.value,
                  fontSize:
                    isMobile
                      ? "18px"
                      : "22px",
                }}
              >
                $
                {tax.toFixed(
                  2
                )}
              </span>
            </div>

            {/* DELIVERY */}
            <div
              style={
                styles.row
              }
            >
              <span
                style={{
                  ...styles.label,
                  fontSize:
                    isMobile
                      ? "18px"
                      : "22px",
                }}
              >
                Delivery
              </span>

              <span
                style={{
                  ...styles.value,
                  fontSize:
                    isMobile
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
            <div
              style={
                styles.dotted
              }
            >
              ..........................
            </div>

            {/* TOTAL */}
            <div
              style={
                styles.row
              }
            >
              <span
                style={{
                  ...styles.totalLabel,
                  fontSize:
                    isMobile
                      ? "24px"
                      : "28px",
                }}
              >
                Total
              </span>

              <span
                style={{
                  ...styles.totalValue,
                  fontSize:
                    isMobile
                      ? "24px"
                      : "28px",
                }}
              >
                $
                {total.toFixed(
                  2
                )}
              </span>
            </div>
          </div>
        )}

        {/* PLACE ORDER */}
        {items.length >
          0 && (
          <div
            style={
              styles.buttonContainer
            }
          >
            <button
              style={{
                ...styles.placeButton,
                width: isMobile
                  ? "100%"
                  : "auto",
                fontSize:
                  isMobile
                    ? "20px"
                    : "24px",
                padding: isMobile
                  ? "15px"
                  : "16px 50px",
              }}
              onClick={
                onPlaceOrder
              }
            >
              Place Order
            </button>
          </div>
        )}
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

  header: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    padding: "0 16px",
  },

  backButton: {
    position: "absolute",
    left: "20px",
    border: "none",
    background: "transparent",
    color: "#F4511E",
    fontSize: "30px",
    cursor: "pointer",
  },

  title: {
    color: "#FFFFFF",
    fontWeight: "800",
    margin: 0,
    textAlign: "center",
  },

  content: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    overflowY: "auto",
    boxSizing: "border-box",
  },

  addressRow: {
    display: "flex",
    alignItems: "center",
  },

  addressLeft: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap",
  },

  addressTitle: {
    color: "#3A1F1F",
    fontWeight: "700",
    margin: 0,
  },

  iconButton: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    cursor: "pointer",
  },

  addressInput: {
    width: "100%",
    minHeight: "90px",
    marginTop: "12px",
    border: "none",
    outline: "none",
    resize: "none",
    borderRadius: "20px",
    backgroundColor: "#E8DDA8",
    padding: "16px",
    boxSizing: "border-box",
    fontSize: "15px",
  },

  addressBox: {
    marginTop: "12px",
    backgroundColor: "#E8DDA8",
    borderRadius: "20px",
    padding: "16px",
    lineHeight: "1.5",
  },

  summaryRow: {
    marginTop: "28px",
    marginBottom: "10px",
  },

  summaryTitle: {
    color: "#3A1F1F",
    fontWeight: "700",
    margin: 0,
  },

  emptyBox: {
    marginTop: "60px",
    textAlign: "center",
    fontSize: "22px",
    color: "#777",
    fontWeight: "700",
  },

  cartItem: {
    marginTop: "20px",
    display: "flex",
    gap: "14px",
  },

  topSection: {
    display: "flex",
    gap: "14px",
    flex: 1,
  },

  foodImage: {
    borderRadius: "18px",
    objectFit: "cover",
  },

  centerInfo: {
    flex: 1,
  },

  foodName: {
    margin: 0,
    color: "#3A1F1F",
    fontWeight: "700",
    lineHeight: "1.3",
  },

  dateText: {
    marginTop: "6px",
    color: "#777",
    fontSize: "14px",
    lineHeight: "1.5",
  },

  cancelButton: {
    marginTop: "12px",
    border: "none",
    backgroundColor: "#F6D6CA",
    color: "#F4511E",
    padding: "7px 16px",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "14px",
  },

  rightInfo: {
    display: "flex",
    flexDirection: "column",
  },

  deleteButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "18px",
  },

  price: {
    marginTop: "10px",
    color: "#F4511E",
    fontWeight: "700",
  },

  itemCount: {
    color: "#777",
    fontSize: "14px",
    marginTop: "4px",
  },

  qtyRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "10px",
  },

  qtyButton: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "16px",
    cursor: "pointer",
  },

  qtyText: {
    color: "#3A1F1F",
    fontWeight: "700",
  },

  line: {
    width: "100%",
    height: "1px",
    backgroundColor: "#E6B3A4",
    marginTop: "22px",
  },

  priceBox: {
    marginTop: "30px",
  },

  row: {
    display: "flex",
    justifyContent:
      "space-between",
    marginBottom: "18px",
    gap: "10px",
  },

  label: {
    color: "#3A1F1F",
  },

  value: {
    color: "#3A1F1F",
    fontWeight: "700",
  },

  dotted: {
    color: "#D6A08C",
    letterSpacing: "3px",
    marginBottom: "18px",
    overflow: "hidden",
  },

  totalLabel: {
    color: "#3A1F1F",
    fontWeight: "700",
  },

  totalValue: {
    color: "#3A1F1F",
    fontWeight: "700",
  },

  buttonContainer: {
    marginTop: "40px",
    display: "flex",
    justifyContent: "center",
  },

  placeButton: {
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    borderRadius: "40px",
    fontWeight: "700",
    cursor: "pointer",
  },

  bottomNav: {
    height: "72px",
    backgroundColor: "#F4511E",
    borderTopLeftRadius: "28px",
    borderTopRightRadius:
      "28px",
    display: "flex",
    justifyContent:
      "space-around",
    alignItems: "center",
    color: "#FFFFFF",
    fontSize: "28px",
    flexShrink: 0,
  },
};

export default ConfirmOrderPage;