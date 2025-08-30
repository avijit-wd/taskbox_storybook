import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchTasks } from "../lib/store";
import TaskList from "./TaskList";

const InboxScreen = () => {
  const dispatch: any = useDispatch();
  const { error } = useSelector((state: any) => state.taskbox);

  useEffect(() => {
    dispatch(fetchTasks());
  }, []);

  if (error) {
    return (
      <div className="page lists-show">
        <div className="wrapper-message">
          <span className="icon-face-sad"></span>
          <p className="title-message">Oh no!</p>
          <p className="subtitle-message">Something went wrong!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page lists-show">
      <nav>
        <h1>Taskbox</h1>
      </nav>
      <TaskList />
    </div>
  );
};
export default InboxScreen;
