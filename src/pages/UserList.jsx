import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers } from "../store/usersSlice";
import UserCard from "../components/UserCard";
import "../pages/UserList.css";

export default function UsersList() {
    const dispatch = useDispatch();
    const { list, status } = useSelector((state) => state.users);

    useEffect(() => {
        if (status === "idle") {
            dispatch(fetchUsers());
        }
    }, [status, dispatch]);

    return (
        <div className="users-page">
            <h1>Наши пользователи</h1>
            <div className="users-grid">
                {status === "loading" && <p>Загрузка...</p>}
                {status === "succeeded" &&
                    list.map((user) => <UserCard key={user.id} user={user} />)}
                {status === "failed" && <p>Ошибка загрузки</p>}
            </div>
        </div>
    );
}
