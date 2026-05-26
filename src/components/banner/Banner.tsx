const Banner = () => {
  return (
    <header
      style={{
        height: "90vh",
        objectFit: "contain",
        backgroundImage:
          "url(https://image.tmdb.org/t/p/original//9l1eZiJHmhr5jIlthMdJN5WYoff.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center center",
      }}
    >
      <div
        style={{
          marginLeft: "30px",
          paddingTop: "300px",
          height: "190px",
        }}
      >
        <h1
          style={{
            fontSize: "4rem",
            fontWeight: "800",
            paddingBottom: "0.3rem",
          }}
        >
          Stranger Things
        </h1>

        <div>
          <button
            style={{
              cursor: "pointer",
              color: "#fff",
              outline: "none",
              border: "none",
              fontWeight: 700,
              borderRadius: "0.2vw",
              paddingLeft: "2rem",
              paddingRight: "2rem",
              marginRight: "1rem",
              paddingTop: "0.5rem",
              backgroundColor: "rgba(51,51,51,0.5)",
              paddingBottom: "0.5rem",
            }}
          >
            ▶ Play
          </button>

          <button
            style={{
              cursor: "pointer",
              color: "#fff",
              outline: "none",
              border: "none",
              fontWeight: 700,
              borderRadius: "0.2vw",
              paddingLeft: "2rem",
              paddingRight: "2rem",
              marginRight: "1rem",
              paddingTop: "0.5rem",
              backgroundColor: "rgba(109,109,110,0.7)",
              paddingBottom: "0.5rem",
            }}
          >
            More Info
          </button>
        </div>

        <h1
          style={{
            width: "45rem",
            lineHeight: "1.3",
            paddingTop: "1rem",
            fontSize: "0.9rem",
            maxWidth: "360px",
            height: "80px",
          }}
        >
          When a young boy vanishes, a small town uncovers a mystery involving secret experiments.
        </h1>
      </div>

      {/* Bottom Fade */}
      <div
        style={{
          height: "7.4rem",
          backgroundImage:
            "linear-gradient(180deg, transparent, rgba(37,37,37,0.61), #111)",
        }}
      />
    </header>
  );
};

export default Banner;