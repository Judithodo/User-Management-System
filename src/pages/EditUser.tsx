import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../app/store";

import UserForm from "../components/UserForm";
import { updateUser } from "../store/userSlice";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state: RootState) =>
    state.users.users.find((u) => u.id === Number(id))
  );

  if (!user) return <h2>User Not Found</h2>;

  const handleUpdate = (name: string, email: string) => {
    dispatch(
      updateUser({
        ...user,
        name,
        email,
      })
    );

    navigate("/users");
  };

  return (
    <div>
      <h1>Edit User</h1>

      <UserForm
        initialName={user.name}
        initialEmail={user.email}
        onSubmit={handleUpdate}
      />
    </div>
  );
};

export default EditUser;