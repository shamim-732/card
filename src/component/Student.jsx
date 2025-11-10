import React from "react";
import Card from "./card";

function Student() {
  const cards = [
    {
      id: 1,
      name: "Riya Akter",
      email: "riya.akter@example.com",
      role: "moderator",
      profilePicture: "src/assets/2237edbf07916f946667fb236a39e5e3.jpg"
    },
    {
      id: 2,
      name: "John Doe",
      email: "john.doe@example.com",
      role: "admin",
      profilePicture: "src/assets/2237edbf07916f946667fb236a39e5e3.jpg"
    },
    {
      id: 3,
      name: "Sarah Khan",
      email: "sarah.khan@example.com",
      role: "user",
      profilePicture: "src/assets/2237edbf07916f946667fb236a39e5e3.jpg"
    },
    {
      id: 4,
      name: "Ali Hasan",
      email: "ali.hasan@example.com",
      role: "moderator",
      profilePicture: "src/assets/download.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="grid gap-6 justify-items-center">
        {cards.map((user) => (
          <Card
            key={user.id}
            title={user.name}
            email={user.email}
            role={user.role}
            image={user.profilePicture}
          />
        ))}
      </div>
    </div>
  );
}

export default Student;
