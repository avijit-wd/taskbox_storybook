import TaskList from "./TaskList";
import { Provider } from "react-redux";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import * as TaskStories from "./Task.stories";

export const MockedState = {
  tasks: [
    {
      ...TaskStories.Default.args.task,
      id: "1",
      title: "Task 1",
      state: "TASK_INBOX",
    },

    {
      ...TaskStories.Default.args.task,
      id: "2",
      title: "Task 2",
      state: "TASK_INBOX",
    },
    {
      ...TaskStories.Default.args.task,
      id: "3",
      title: "Task 3",
      state: "TASK_INBOX",
    },
    {
      ...TaskStories.Default.args.task,
      id: "4",
      title: "Task 4",
      state: "TASK_INBOX",
    },
    {
      ...TaskStories.Default.args.task,
      id: "5",
      title: "Task 5",
      state: "TASK_INBOX",
    },
    {
      ...TaskStories.Default.args.task,
      id: "6",
      title: "Task 6",
      state: "TASK_INBOX",
    },
  ],
  status: "idle",
  error: null,
};

// Create a mock store for the TaskList component
const MockStore = ({ taskboxState, children }) => {
  return (
    <Provider
      store={configureStore({
        reducer: {
          taskbox: createSlice({
            name: "taskbox",
            initialState: taskboxState,
            reducers: {
              updateTaskState: (state, action) => {
                const { id, newTaskState } = action.payload;
                const task = state.tasks.findIndex((task) => task.id === id);
                if (task >= 0) {
                  state.tasks[task].state = newTaskState;
                }
              },
            },
          }).reducer,
        },
      })}
    >
      {children}
    </Provider>
  );
};

export default {
  title: "TaskList",
  component: TaskList,
  decorators: [(story) => <div style={{ padding: "3rem" }}>{story()}</div>],
  tags: ["autodocs"],
  excludeStories: /.*MockedState$/,
};

export const Default = {
  decorators: [
    (story) => <MockStore taskboxState={MockedState}>{story()}</MockStore>,
  ],
};

export const WithPinnedTasks = {
  decorators: [
    (story) => {
      const pinnedTasks = [
        ...MockedState.tasks.slice(0, 5),
        { id: "6", title: "Task 6 (pinned)", state: "TASK_PINNED" },
      ];
      return (
        <MockStore taskboxState={{ ...MockedState, tasks: pinnedTasks }}>
          {story()}
        </MockStore>
      );
    },
  ],
};

export const WithLoading = {
  decorators: [
    (story) => (
      <MockStore taskboxState={{ ...MockedState, status: "loading" }}>
        {story()}
      </MockStore>
    ),
  ],
};

export const Empty = {
  decorators: [
    (story) => (
      <MockStore taskboxState={{ ...MockedState, tasks: [] }}>
        {story()}
      </MockStore>
    ),
  ],
};
