import type { User } from "../types/user";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deleteUser } from "../store/userSlice";

interface Props {
  user: User;
}

const UserCard = ({ user }: Props) => {
  const dispatch = useDispatch();

  return (
    <div
      style={{
        border: "1px solid gray",
        margin: "10px",
        padding: "10px",
      }}
    >
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>{user.address.city}</p>

      <Link to={`/users/${user.id}`}>View</Link>
      <br />

      <Link to={`/edit-user/${user.id}`}>Edit</Link>
      <br />

      <button onClick={() => dispatch(deleteUser(user.id))}>
        Delete
      </button>
    </div>
  );
};

export default UserCard;