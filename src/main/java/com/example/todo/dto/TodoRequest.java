package com.example.todo.dto;

import jakarta.validation.constraints.NotBlank;

public record TodoRequest( 
    @NotBlank(message = "Title is empty")
    String title,
    String description,
    
    Boolean completed){


}
