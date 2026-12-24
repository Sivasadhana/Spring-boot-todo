
package com.example.todo.service;

import com.example.todo.repository.TodoRepository;
import com.example.todo.dto.TodoRequest;
import com.example.todo.model.TodoModel;

import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.util.List;

@Service
public class TodoServiceImpl implements TodoService {

    private final TodoRepository todoRepository;

    public TodoServiceImpl(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    // Create Todo
    @Override
    public TodoModel postTodo(TodoRequest request) {

        TodoModel todo = new TodoModel();

        todo.setTitle(request.title());
        todo.setDescription(request.description());
        todo.setCompleted(
            request.completed() != null && request.completed()
        );

        return todoRepository.save(todo);
    }

    // Get All Todos
    @Override
    public List<TodoModel> getAllTodo() {

        return todoRepository.findAll();
    }

    // Get Todo By ID
    @Override
    public TodoModel getTodoById(Long id) {

        return todoRepository.findById(id)
                .orElseThrow(
                    () -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Data not found"
                    )
                );
    }

    // Update Todo
    @Override
    public TodoModel updateTodo(Long id, TodoRequest request) {

        TodoModel todo = getTodoById(id);

        todo.setTitle(request.title());
        todo.setDescription(request.description());
        todo.setCompleted(
            request.completed() != null && request.completed()
        );

        return todoRepository.save(todo);
    }

    // Delete Todo
    @Override
    public void deleteTodo(Long id) {

        TodoModel todo = getTodoById(id);

        todoRepository.delete(todo);
    }
}
