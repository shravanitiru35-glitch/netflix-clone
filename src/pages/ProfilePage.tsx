import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const navigate = useNavigate();

  // SAFE SAMPLE PROFILES (replace with backend later)
  const profiles = [
    {
      id: 1,
      name: "John",
      avatar:
        "https://i.pinimg.com/originals/3a/3b/3a/3a3b3a3b3a.jpg",
      pin: "1234",
    },
    {
      id: 2,
      name: "Kids",
      avatar:
        "https://i.pinimg.com/originals/8b/8b/8b/8b8b8b8b8b.jpg",
      pin: "",
    },
    {
      id: 3,
      name: "Admin",
      avatar:
        "https://i.pinimg.com/originals/1a/1a/1a/1a1a1a1a1a.jpg",
      pin: "9999",
    },
  ];

  // ✅ SAFE PROFILE SELECT HANDLER
  const handleSelectProfile = (profile: any) => {
    try {
      // SAVE PROFILE SAFELY
      localStorage.setItem(
        "selectedProfile",
        JSON.stringify(profile)
      );

      // PIN CHECK LOGIC
      if (profile?.pin && profile.pin.length > 0) {
        navigate("/pin");
      } else {
        navigate("/browse");
      }
    } catch (error) {
      console.log("Profile selection error:", error);
    }
  };

  return (
    <div
      style={{
        background: "black",
        height: "100vh",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* TITLE */}
      <h1
        style={{
          fontSize: "50px",
          marginBottom: "40px",
        }}
      >
        Who is watching?
      </h1>

      {/* PROFILE LIST */}
      <div
        style={{
          display: "flex",
          gap: "30px",
        }}
      >
        {profiles.map((profile) => (
          <div
            key={profile.id}
            onClick={() =>
              handleSelectProfile(profile)
            }
            style={{
              cursor: "pointer",
              textAlign: "center",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform =
                "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform =
                "scale(1)")
            }
          >
            {/* AVATAR */}
            <img
              src={profile.avatar}
              alt={profile.name}
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "8px",
                objectFit: "cover",
              }}
            />

            {/* NAME */}
            <p
              style={{
                marginTop: "10px",
                fontSize: "18px",
              }}
            >
              {profile.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfilePage;