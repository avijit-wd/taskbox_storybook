import "../index.css";
import { useDispatch, useSelector } from "react-redux";
import { updateTaskState } from "../lib/store";
import { Task } from "./Task";

const TaskList = () => {
  const dispatch: any = useDispatch();
  const tasks = useSelector((state: any) => {
    const tasksInOrder = [
      ...state.taskbox.tasks.filter((t: any) => t.state === "TASK_PINNED"),
      ...state.taskbox.tasks.filter((t: any) => t.state !== "TASK_PINNED"),
    ];

    const filteredTasks = [
      ...tasksInOrder.filter((t) => t.state !== "TASK_ARCHIVED"),
      ...tasksInOrder.filter((t) => t.state === "TASK_ARCHIVED"),
    ];
    return filteredTasks;
  });

  const loading = useSelector(
    (state: any) => state.taskbox.status === "loading"
  );

  const pinTask = (id: any) => {
    dispatch(updateTaskState({ id, newTaskState: "TASK_PINNED" }));
  };

  const archiveTask = (id: any) => {
    dispatch(updateTaskState({ id, newTaskState: "TASK_ARCHIVED" }));
  };

  const LoadingRow = (
    <div className="loading-item">
      <span className="glow-checkbox" />
      <span className="glow-text">
        <span>Loading</span>
        <span>cool</span>
        <span>state</span>
      </span>
    </div>
  );

  if (loading) {
    return (
      <div className="list-items" data-testid="loading" key={"loading"}>
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
        {LoadingRow}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="list-items" key="empty" data-testid="empty">
        <div className="wrapper-message">
          <span className="icon-check"></span>
          <p className="title-message">You have no task</p>
          <p className="subtitle-message">sit back and relax</p>
        </div>
      </div>
    );
  }

  return (
    <div className="list-items">
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          onPinTask={(task: any) => pinTask(task)}
          onArchiveTask={(task: any) => archiveTask(task)}
        />
      ))}
    </div>
  );
};
export default TaskList;
