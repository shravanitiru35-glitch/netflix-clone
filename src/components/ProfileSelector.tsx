import { useState } from "react";

import { useProfile } from "../context/ProfileContext";
import ProfilePinModal from "./ProfilePinModal";

const profiles = [
  {
    id: 1,
    name: "Sai",
    avatar:
      "https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png",
    pin: "1234",
  },

  {
    id: 2,
    name: "Guest",
    avatar:
      "https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png",
    pin: "0000",
  },
];

export default function ProfileSelector() {
  const { setProfile } = useProfile();

  const [selectedProfile, setSelectedProfile] =
    useState<(typeof profiles)[0] | null>(null);

  return (
    <>
      {/* 👤 Profiles */}
      <div className="flex gap-10 justify-center mt-20">
        {profiles.map((profile) => (
          <div
            key={profile.id}
            className="
              cursor-pointer
              text-center
              hover:scale-110
              transition
            "
            onClick={() => setSelectedProfile(profile)}
          >
            <img
              src={profile.avatar}
              alt={profile.name}
              className="
                w-32
                rounded
                border-4
                border-transparent
                hover:border-white
              "
            />

            <p className="mt-3 text-white">
              {profile.name}
            </p>
          </div>
        ))}
      </div>

      {/* 🔐 PIN MODAL */}
      {selectedProfile && (
        <ProfilePinModal
          profile={selectedProfile}
          onClose={() => setSelectedProfile(null)}
          onSuccess={() => {
            // ✅ PIN CHECK SUCCESS
            setProfile(selectedProfile);

            // 🚀 redirect to browse page
            window.location.href = "/browse";
          }}
        />
      )}
    </>
  );
}