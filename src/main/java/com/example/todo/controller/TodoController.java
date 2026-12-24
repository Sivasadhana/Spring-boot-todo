
package com.example.todo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import jakarta.validation.Valid;

import com.example.todo.dto.TodoRequest;
import com.example.todo.model.TodoModel;
import com.example.todo.service.TodoService;

@RestController
@RequestMapping("/api/todo")
@CrossOrigin(origins = "http://localhost:5173")
public class TodoController {

    private final TodoService todoService;

    public TodoController(TodoService todoService) {
        this.todoService = todoService;
    }

    // Create Todo
    @PostMapping("/posttodo")
    public ResponseEntity<TodoModel> postTodo(
            @Valid @RequestBody TodoRequest request) {

        TodoModel todo = todoService.postTodo(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(todo);
    }

    // Get All Todos
    @GetMapping("/getall")
    public ResponseEntity<List<TodoModel>> getAllTodo() {

        List<TodoModel> todos = todoService.getAllTodo();

        return ResponseEntity.ok(todos);
    }

    // Get Todo By ID
    @GetMapping("/{id}")
    public ResponseEntity<TodoModel> getTodoById(
            @PathVariable Long id) {

        TodoModel todo = todoService.getTodoById(id);

        return ResponseEntity.ok(todo);
    }

    // Update Todo
    @PutMapping("/update/{id}")
    public ResponseEntity<TodoModel> updateTodo(
            @PathVariable Long id,
            @Valid @RequestBody TodoRequest request) {

        TodoModel todo = todoService.updateTodo(id, request);

        return ResponseEntity.ok(todo);
    }

    // Delete Todo
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteTodo(
            @PathVariable Long id) {

        todoService.deleteTodo(id);

        return ResponseEntity.noContent().build();
    }
}
