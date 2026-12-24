package com.example.todo.service;
import com.example.todo.dto.TodoRequest;
import com.example.todo.model.TodoModel;
import java.util.List;

public interface TodoService {

    //crud

    TodoModel postTodo(TodoRequest request);

    //read
    List<TodoModel> getAllTodo();

    TodoModel getTodoById(Long id);

    //update
    TodoModel updateTodo(Long id, TodoRequest request);

    //delete
    void deleteTodo(Long id);
}