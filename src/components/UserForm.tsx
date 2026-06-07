import { useState } from "react";

interface Props {
  initialName?: string;
  initialEmail?: string;

  onSubmit: (
    name: string,
    email: string
  ) => void;
}

const UserForm = ({
  initialName = "",
  initialEmail = "",
  onSubmit,
}: Props) => {
  const [name, setName] =
    useState(initialName);

  const [email, setEmail] =
    useState(initialEmail);

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    onSubmit(name, email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />
      </div>

      <div>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />
      </div>

      <button type="submit">
        Save User
      </button>
    </form>
  );
};

export default UserForm;