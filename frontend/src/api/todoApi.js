
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8081/api/todo"
});

// Get all todos
export const getAllTodos = () => {
    return API.get("/getall");
};

// Add new todo
export const addTodo = (todo) => {
    return API.post("/posttodo", todo);
};

// Update todo
export const updateTodo = (id, todo) => {
    return API.put(`/update/${id}`, todo);
};

// Delete todo
export const deleteTodo = (id) => {
    return API.delete(`/delete/${id}`);
};
