import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PinLockPage = () => {
  const navigate = useNavigate();

  const profile = JSON.parse(
    localStorage.getItem("selectedProfile") || "{}"
  );

  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const handleVerify = () => {
    console.log("Entered PIN:", pin);
    console.log("Stored PIN:", profile.pin);

    if (String(profile.pin) === String(pin)) {
      navigate("/browse", { replace: true });
    } else {
      setError("Incorrect PIN");
    }
  };

  if (!profile.name) {
    return (
      <div
        style={{
          height: "100vh",
          background: "black",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        No profile selected. Go back to "/"
      </div>
    );
  }

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "black",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
      }}
    >
      <h1>Enter PIN for {profile.name}</h1>

      <input
        type="password"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
        style={{
          padding: "12px",
          fontSize: "18px",
          marginTop: "20px",
          borderRadius: "4px",
        }}
      />

      <button
        onClick={handleVerify}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "red",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Unlock
      </button>

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {error}
        </p>
      )}
    </div>
  );
};

export default PinLockPage;