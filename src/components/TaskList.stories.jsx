import TaskList from "./TaskList";

export default {
  title: "TaskList",
  component: TaskList,
  tags: ["autodocs"],
};

export const Default = {
  args: {
    tasks: [
      { id: "1", title: "Task 1", state: "TASK_INBOX" },
      { id: "2", title: "Task 2", state: "TASK_INBOX" },
      { id: "3", title: "Task 3", state: "TASK_INBOX" },
      { id: "4", title: "Task 4", state: "TASK_INBOX" },
      { id: "5", title: "Task 5", state: "TASK_INBOX" },
      { id: "6", title: "Task 6", state: "TASK_INBOX" },
    ],
    loading: false,
    onPinTask: (id) => {
      console.log(`Pin task ${id}`);
    },
    onArchiveTask: (id) => {
      console.log(`Archive task ${id}`);
    },
  },
};

export const WithPinnedTasks = {
  args: {
    ...Default.args,
    tasks: [
      ...Default.args.tasks.slice(0, 5),
      { id: "6", title: "Task 6 (pinned)", state: "TASK_PINNED" },
    ],
  },
};

export const WithLoading = {
  args: {
    ...Default.args,
    loading: true,
    tasks: [],
  },
};

export const Empty = {
  args: {
    ...Default.args,
    tasks: [],
  },
};
