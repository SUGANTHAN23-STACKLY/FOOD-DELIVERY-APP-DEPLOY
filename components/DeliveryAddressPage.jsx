// src/components/DeliveryAddressPage.jsx

import React, {
  useState,
  useEffect,
} from "react";

const DeliveryAddressPage = ({
  onBack,
}) => {
  const [selected, setSelected] =
    useState(null);

  const [showAddForm, setShowAddForm] =
    useState(false);

  const [newName, setNewName] =
    useState("");

  const [newAddress, setNewAddress] =
    useState("");

  // RESPONSIVE
  const [isMobile, setIsMobile] =
    useState(
      window.innerWidth <= 768
    );

  // EMPTY ADDRESS LIST
  const [addresses, setAddresses] =
    useState([]);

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

  // APPLY ADDRESS
  const handleApply = () => {
    if (
      !newName.trim() ||
      !newAddress.trim()
    ) {
      alert(
        "Please fill all fields"
      );
      return;
    }

    const updatedAddresses = [
      ...addresses,
      {
        title: newName,
        address: newAddress,
      },
    ];

    setAddresses(updatedAddresses);

    setNewName("");
    setNewAddress("");

    setShowAddForm(false);

    alert("Address Added");
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div
        style={{
          ...styles.header,
          height: isMobile
            ? "110px"
            : "22vh",
        }}
      >
        <button
          style={{
            ...styles.backButton,
            fontSize: isMobile
              ? "26px"
              : "32px",
          }}
          onClick={onBack}
        >
          ←
        </button>

        <h1
          style={{
            ...styles.title,
            fontSize: isMobile
              ? "28px"
              : "40px",
          }}
        >
          {showAddForm
            ? "Add New Address"
            : "Delivery Address"}
        </h1>
      </div>

      {/* CARD */}
      <div
        style={{
          ...styles.card,
          padding: isMobile
            ? "20px 16px"
            : "35px",
        }}
      >
        {/* ADD FORM */}
        {showAddForm ? (
          <>
            {/* ICON */}
            <div
              style={{
                ...styles.iconContainer,
                fontSize: isMobile
                  ? "70px"
                  : "100px",
                marginBottom:
                  isMobile
                    ? "25px"
                    : "40px",
              }}
            >
              🏠
            </div>

            {/* NAME */}
            <div style={styles.inputGroup}>
              <label
                style={{
                  ...styles.label,
                  fontSize:
                    isMobile
                      ? "16px"
                      : "20px",
                }}
              >
                Name
              </label>

              <input
                type="text"
                placeholder="Anna House"
                style={{
                  ...styles.input,
                  fontSize:
                    isMobile
                      ? "15px"
                      : "18px",
                  padding:
                    isMobile
                      ? "14px"
                      : "18px",
                }}
                value={newName}
                onChange={(e) =>
                  setNewName(
                    e.target.value
                  )
                }
              />
            </div>

            {/* ADDRESS */}
            <div style={styles.inputGroup}>
              <label
                style={{
                  ...styles.label,
                  fontSize:
                    isMobile
                      ? "16px"
                      : "20px",
                }}
              >
                Address
              </label>

              <textarea
                placeholder="778 Locust View Drive Oakland, CA"
                style={{
                  ...styles.textArea,
                  fontSize:
                    isMobile
                      ? "15px"
                      : "18px",
                  padding:
                    isMobile
                      ? "14px"
                      : "18px",
                  minHeight:
                    isMobile
                      ? "100px"
                      : "120px",
                }}
                value={newAddress}
                onChange={(e) =>
                  setNewAddress(
                    e.target.value
                  )
                }
              />
            </div>

            {/* APPLY BUTTON */}
            <button
              style={{
                ...styles.applyButton,
                width: isMobile
                  ? "100%"
                  : "auto",
                fontSize:
                  isMobile
                    ? "18px"
                    : "22px",
                padding: isMobile
                  ? "14px"
                  : "14px 60px",
                marginTop:
                  isMobile
                    ? "20px"
                    : "40px",
              }}
              onClick={handleApply}
            >
              Apply
            </button>
          </>
        ) : (
          <>
            {/* EMPTY MESSAGE */}
            {addresses.length ===
              0 && (
              <div
                style={
                  styles.emptyContainer
                }
              >
                <div
                  style={{
                    ...styles.emptyIcon,
                    fontSize:
                      isMobile
                        ? "60px"
                        : "80px",
                  }}
                >
                  📍
                </div>

                <p
                  style={{
                    ...styles.emptyText,
                    fontSize:
                      isMobile
                        ? "18px"
                        : "22px",
                  }}
                >
                  No address added
                  yet
                </p>
              </div>
            )}

            {/* ADDRESS LIST */}
            {addresses.map(
              (item, index) => (
                <div
                  key={index}
                  style={{
                    ...styles.addressItem,
                    padding:
                      isMobile
                        ? "18px 0"
                        : "24px 0",
                    alignItems:
                      isMobile
                        ? "flex-start"
                        : "center",
                  }}
                >
                  {/* LEFT */}
                  <div
                    style={{
                      ...styles.left,
                      gap: isMobile
                        ? "12px"
                        : "16px",
                    }}
                  >
                    <div
                      style={{
                        ...styles.homeIcon,
                        fontSize:
                          isMobile
                            ? "28px"
                            : "34px",
                      }}
                    >
                      🏠
                    </div>

                    <div>
                      <h3
                        style={{
                          ...styles.addressTitle,
                          fontSize:
                            isMobile
                              ? "18px"
                              : "22px",
                        }}
                      >
                        {item.title}
                      </h3>

                      <p
                        style={{
                          ...styles.addressText,
                          fontSize:
                            isMobile
                              ? "13px"
                              : "14px",
                        }}
                      >
                        {item.address}
                      </p>
                    </div>
                  </div>

                  {/* RADIO */}
                  <button
                    style={{
                      ...styles.radioButton,
                      fontSize:
                        isMobile
                          ? "24px"
                          : "28px",
                    }}
                    onClick={() =>
                      setSelected(
                        index
                      )
                    }
                  >
                    {selected ===
                    index
                      ? "◉"
                      : "◎"}
                  </button>
                </div>
              )
            )}

            {/* ADD BUTTON */}
            <button
              style={{
                ...styles.addButton,
                width: isMobile
                  ? "100%"
                  : "auto",
                fontSize:
                  isMobile
                    ? "16px"
                    : "20px",
                padding: isMobile
                  ? "14px"
                  : "14px 30px",
              }}
              onClick={() =>
                setShowAddForm(
                  true
                )
              }
            >
              Add New Address
            </button>
          </>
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
    fontFamily: "Arial",
    overflowX: "hidden",
  },

  // HEADER
  header: {
    minHeight: "110px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    padding: "0 16px",
    boxSizing: "border-box",
  },

  backButton: {
    position: "absolute",
    left: "16px",
    border: "none",
    background: "transparent",
    color: "#F4511E",
    cursor: "pointer",
  },

  title: {
    color: "#FFF",
    fontWeight: "800",
    margin: 0,
    textAlign: "center",
    lineHeight: "1.3",
  },

  // CARD
  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius: "40px",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    overflowY: "auto",
  },

  // EMPTY
  emptyContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "18px",
    textAlign: "center",
  },

  emptyIcon: {
    color: "#F4511E",
  },

  emptyText: {
    color: "#555",
    fontWeight: "600",
    margin: 0,
  },

  // ADDRESS ITEM
  addressItem: {
    display: "flex",
    justifyContent: "space-between",
    borderBottom:
      "1px solid #F4CBBE",
    gap: "12px",
  },

  left: {
    display: "flex",
    flex: 1,
    minWidth: 0,
  },

  homeIcon: {
    color: "#F4511E",
    flexShrink: 0,
  },

  addressTitle: {
    margin: 0,
    color: "#3A1F1F",
    fontWeight: "700",
    lineHeight: "1.4",
    wordBreak: "break-word",
  },

  addressText: {
    marginTop: "6px",
    color: "#555",
    lineHeight: "1.5",
    wordBreak: "break-word",
  },

  radioButton: {
    border: "none",
    background: "transparent",
    color: "#F4511E",
    cursor: "pointer",
    flexShrink: 0,
  },

  // ADD BUTTON
  addButton: {
    marginTop: "auto",
    alignSelf: "center",
    borderRadius: "40px",
    border: "none",
    backgroundColor: "#F7D7CB",
    color: "#F4511E",
    cursor: "pointer",
    fontWeight: "600",
  },

  // FORM ICON
  iconContainer: {
    textAlign: "center",
    color: "#F4511E",
  },

  // INPUTS
  inputGroup: {
    marginBottom: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  label: {
    fontWeight: "700",
    color: "#3A1F1F",
  },

  input: {
    width: "100%",
    borderRadius: "18px",
    border: "none",
    backgroundColor: "#E8DDA8",
    outline: "none",
    boxSizing: "border-box",
  },

  textArea: {
    width: "100%",
    borderRadius: "18px",
    border: "none",
    backgroundColor: "#E8DDA8",
    outline: "none",
    resize: "none",
    boxSizing: "border-box",
  },

  // APPLY BUTTON
  applyButton: {
    alignSelf: "center",
    borderRadius: "40px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFF",
    fontWeight: "700",
    cursor: "pointer",
  },

  // BOTTOM NAV
  bottomNav: {
    backgroundColor: "#F4511E",
    borderTopLeftRadius: "28px",
    borderTopRightRadius: "28px",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    color: "#FFF",
    flexShrink: 0,
  },
};

export default DeliveryAddressPage;