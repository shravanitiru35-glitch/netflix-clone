const Navbar = () => {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 100,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        background:
          "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent)",
      }}
    >
      {/* LEFT */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "25px",
        }}
      >
        <h1
          style={{
            color: "#E50914",
            fontSize: "2rem",
            fontWeight: "bold",
            letterSpacing: "1px",
          }}
        >
          NETFLIX
        </h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            fontSize: "14px",
          }}
        >
          <span>Home</span>
          <span>TV Shows</span>
          <span>Movies</span>
          <span>New & Popular</span>
          <span>My List</span>
        </div>
      </div>

      {/* RIGHT */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          fontSize: "18px",
        }}
      >
        <span>🔍</span>
        <span>🔔</span>

        <img
          src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
          alt="avatar"
          style={{
            width: "35px",
            borderRadius: "4px",
          }}
        />
      </div>
    </nav>
  );
};

export default Navbar;