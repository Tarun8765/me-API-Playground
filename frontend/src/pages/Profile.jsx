import { useEffect, useState } from "react";
export default function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/profile")
      .then((res) => res.json())
      .then((data) => setProfile(data));
  }, []);

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="p-4 border   ">
      <h1 className="text-xl font-bold">{profile.name}</h1>
      <h2 className="mt-2 font-semibold">Email:</h2>
      <p>{profile.email}</p>
      <h2 className="mt-2 font-semibold">Skills:</h2>
      <ul style={{ listStyleType: "none" }} className="d-flex ">
        {profile.skills.map((s) => (
          <li className="mx-1" key={s}>
            {s}
          </li>
        ))}
      </ul>{" "}
    </div>
  );
}
