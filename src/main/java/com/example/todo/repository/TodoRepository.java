package com.example.todo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.todo.model.TodoModel;

public interface TodoRepository extends JpaRepository<TodoModel, Long> {

    //save
    //getById
    //findAll
    //deleteById
    

}
