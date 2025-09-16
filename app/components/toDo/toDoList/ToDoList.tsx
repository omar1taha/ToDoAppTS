import React from "react";
import { FlatList, View, Text, ListRenderItem } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TodoItem as TodoItemType, TodoListProps } from "@/app/types/toDo";
import TodoItem from "../toDoItem/ToDoItem";
import { todoListStyles } from "./ToDoList.style";

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete }) => {
  const renderTodoItem: ListRenderItem<TodoItemType> = ({ item }) => (
    <TodoItem todo={item} onToggle={onToggle} onDelete={onDelete} />
  );

  const keyExtractor = (item: TodoItemType): string => item.id;

  const renderEmptyState = () => (
    <View style={todoListStyles.emptyStateContainer}>
      <Ionicons name="checkmark-circle-outline" size={80} color="#E0E0E0" />
      <Text style={todoListStyles.emptyStateTitle}>No tasks yet!</Text>

      <Text style={todoListStyles.emptyStateSubtitle}>Add a task above to get started</Text>
    </View>
  );

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <View style={todoListStyles.container}>
      {todos.length > 0 && (
        <View style={todoListStyles.statsContainer}>
          {/* <Text style={todoListStyles.statsText}>
            {completedCount} of {totalCount} completed
          </Text> */}
        </View>
      )}

      <FlatList
        data={todos}
        renderItem={renderTodoItem}
        keyExtractor={keyExtractor}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={todos.length === 0 ? todoListStyles.emptyListContent : undefined}
      />
    </View>
  );
};

export default TodoList;
