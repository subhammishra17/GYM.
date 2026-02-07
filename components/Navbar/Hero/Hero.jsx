import bg from "../../../assets/OIP 1.jpg";

function Hero() {
  return (
    <div
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.6)",
          padding: "40px",
          borderRadius: "10px",
          textAlign: "center",
          color: "#fff",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "15px" }}>
          Build Your Perfect Body
        </h1>

        <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
          Train hard. Stay strong. Transform yourself.
        </p>

        <button
          style={{
            padding: "15px 30px",
            fontSize: "1rem",
            fontWeight: "bold",
            backgroundColor: "#e63946",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() => alert("Get Started Clicked!")}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Hero;
