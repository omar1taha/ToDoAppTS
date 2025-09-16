import React from "react";
import { View, Text, TouchableOpacity, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { todoItemStyles } from "./ToDoItem.style";
import { TodoItemProps } from "@/app/types/toDo";

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  const handleToggle = (): void => {
    onToggle(todo.id);
  };

  const handleDelete = (): void => {
    onDelete(todo.id);
  };

  return (
    <Animated.View style={[todoItemStyles.container, todo.completed && todoItemStyles.completedContainer]}>
      <TouchableOpacity style={todoItemStyles.checkboxContainer} onPress={handleToggle} activeOpacity={0.7}>
        <View style={[todoItemStyles.checkbox, todo.completed && todoItemStyles.checkedBox]}>
          {todo.completed && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
        </View>
      </TouchableOpacity>

      <View style={todoItemStyles.contentContainer}>
        <Text style={[todoItemStyles.todoTitle, todo.completed && todoItemStyles.completedText]} numberOfLines={1}>
          {todo.title}
        </Text>
        {todo.description && (
          <Text
            style={[todoItemStyles.todoDescription, todo.completed && todoItemStyles.completedDescription]}
            numberOfLines={2}
          >
            {todo.description}
          </Text>
        )}
      </View>

      <TouchableOpacity style={todoItemStyles.deleteButton} onPress={handleDelete} activeOpacity={0.7}>
        <Ionicons name="close" size={20} color="#FF6B6B" />
      </TouchableOpacity>
    </Animated.View>
  );
};

export default TodoItem;
