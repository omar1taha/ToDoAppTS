import React, { useState } from "react";
import { Text, View, KeyboardAvoidingView, Platform } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { TodoItem } from "@/app/types/toDo";
import { createTodo } from "../ToDoUtils";

import { todoAppStyles } from "./ToDoMain.styles";
import TodoInput from "../toDoInput/ToDoInput";
import TodoList from "../toDoList/ToDoList";

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<TodoItem[]>([]);

  const handleAddTodo = (title: string, description?: string): void => {
    const newTodo = createTodo(title, description);
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  };

  const handleToggleTodo = (id: string): void => {
    setTodos((prevTodos) => prevTodos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  };

  const handleDeleteTodo = (id: string): void => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const handleClearCompleted = (): void => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <View style={todoAppStyles.container}>
      <LinearGradient
        colors={["#4A90E2", "#7B68EE"]}
        style={todoAppStyles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {totalCount > 0 && (
          <Text style={todoAppStyles.headerSubtitle}>
            {completedCount} of {totalCount} tasks completed
          </Text>
        )}
      </LinearGradient>

      <KeyboardAvoidingView style={todoAppStyles.content} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <View style={todoAppStyles.todoContainer}>
          <TodoInput onAddTodo={handleAddTodo} />
          <TodoList
            todos={todos}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
            onClearCompleted={handleClearCompleted}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default TodoApp;
