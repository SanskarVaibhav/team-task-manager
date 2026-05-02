import API from "./api";

const getTasks = () => API.get("/tasks");
const createTask = (data) => API.post("/tasks", data);

const taskService = {
  getTasks,
  createTask,
};

export default taskService;