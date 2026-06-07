import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

const UserDetails = () => {
  const { id } = useParams();

  const user = useSelector((state: RootState) =>
    state.users.users.find((u) => u.id === Number(id))
  );

  if (!user) return <h2>User Not Found</h2>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.address.city}</p>
      <p>{user.address.street}</p>
    </div>
  );
};

export default UserDetails;