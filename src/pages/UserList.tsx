import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../store/userSlice";
import UserCard from "../components/UserCard";
import type { RootState, AppDispatch } from "../app/store";
import { Link } from "react-router-dom";

const UserList = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { users, loading } = useSelector(
    (state: RootState) => state.users
  );

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Users</h1>

      <Link to="/add-user">Add User</Link>

      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
};

export default UserList;