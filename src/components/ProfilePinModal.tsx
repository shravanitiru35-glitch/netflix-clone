import { useState } from "react";

interface Profile {
  id: number;
  name: string;
  avatar: string;
  pin: string;
}

interface Props {
  profile: Profile;
  onSuccess: () => void;
  onClose: () => void;
}

export default function ProfilePinModal({
  profile,
  onSuccess,
  onClose,
}: Props) {
  const [enteredPin, setEnteredPin] = useState("");
  const [error, setError] = useState("");

  // 🔐 PIN CHECK
  const handleSubmit = () => {
    if (enteredPin === profile.pin) {
      setError("");

      // ✅ unlock profile
      onSuccess();
    } else {
      setError("Incorrect PIN");
    }
  };

  return (
    <div
      className="
        fixed
        inset-0
        bg-black/80
        flex
        items-center
        justify-center
        z-50
      "
    >
      <div
        className="
          bg-[#141414]
          p-8
          rounded-lg
          w-[400px]
          text-white
          shadow-2xl
          animate-fadeIn
        "
      >
        {/* 👤 Avatar */}
        <div className="flex flex-col items-center">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="
              w-24
              h-24
              rounded
              object-cover
              mb-4
            "
          />

          <h2 className="text-2xl font-bold mb-2">
            {profile.name}
          </h2>

          <p className="text-gray-400 text-sm mb-6">
            Enter Profile PIN
          </p>
        </div>

        {/* 🔐 PIN INPUT */}
        <input
          type="password"
          maxLength={4}
          value={enteredPin}
          onChange={(e) => {
            setEnteredPin(e.target.value);
            setError("");
          }}
          placeholder="••••"
          className="
            w-full
            bg-[#333]
            text-white
            p-4
            rounded
            outline-none
            text-center
            tracking-[10px]
            text-2xl
            mb-4
          "
        />

        {/* ❌ ERROR */}
        {error && (
          <p className="text-red-500 text-sm text-center mb-4">
            {error}
          </p>
        )}

        {/* 🎬 ACTION BUTTONS */}
        <div className="flex gap-4">
          <button
            onClick={handleSubmit}
            className="
              flex-1
              bg-red-600
              hover:bg-red-700
              transition
              py-3
              rounded
              font-bold
            "
          >
            Unlock
          </button>

          <button
            onClick={onClose}
            className="
              flex-1
              bg-gray-700
              hover:bg-gray-600
              transition
              py-3
              rounded
              font-bold
            "
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}