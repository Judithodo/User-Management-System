import UserForm from "../components/UserForm";

import { useDispatch } from "react-redux";

import { addUser } from "../store/userSlice";

import { useNavigate } from "react-router-dom";

const AddUser = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleAdd = (
    name: string,
    email: string
  ) => {
    dispatch(
      addUser({
        id: Date.now(),
        name,
        email,
        address: {
          city: "",
          street: "",
        },
      })
    );

    navigate("/users");
  };

  return (
    <div>
      <h1>Add User</h1>

      <UserForm onSubmit={handleAdd} />
    </div>
  );
};

export default AddUser;