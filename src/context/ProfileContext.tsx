import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

interface Profile {
  id: number;
  name: string;
  avatar: string;
}

interface ProfileContextType {
  profile: Profile | null;
  setProfile: (profile: Profile) => void;
}

const ProfileContext = createContext<ProfileContextType>({
  profile: null,
  setProfile: () => {},
});

export function ProfileProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [profile, setProfileState] = useState<Profile | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("profile");

    if (saved) {
      setProfileState(JSON.parse(saved));
    }
  }, []);

  const setProfile = (profile: Profile) => {
    localStorage.setItem("profile", JSON.stringify(profile));
    setProfileState(profile);
  };

  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export const useProfile = () => useContext(ProfileContext);
