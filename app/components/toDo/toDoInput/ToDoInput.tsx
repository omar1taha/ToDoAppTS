import { TodoInputProps } from "@/app/types/toDo";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Alert, Keyboard, Modal, Text, TextInput, TouchableOpacity, View } from "react-native";
import { validateTodoDescription, validateTodoTitle } from "../ToDoUtils";
import { todoInputStyles } from "./ToDoInput.style";

const TodoInput: React.FC<TodoInputProps> = ({ onAddTodo }) => {
  const [inputTitle, setInputTitle] = useState<string>("");
  const [inputDescription, setInputDescription] = useState<string>("");
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);

  const handleDetailedAdd = (): void => {
    if (!validateTodoTitle(inputTitle)) {
      Alert.alert("Invalid Input", "Please enter a valid task title (1-50 characters)");
      return;
    }

    if (inputDescription && !validateTodoDescription(inputDescription)) {
      Alert.alert("Invalid Input", "Description must be less than 200 characters");
      return;
    }

    onAddTodo(inputTitle, inputDescription || undefined);
    setInputTitle("");
    setInputDescription("");
    setIsModalVisible(false);
    Keyboard.dismiss();
  };

  const openDetailModal = (): void => {
    setIsModalVisible(true);
  };

  const closeModal = (): void => {
    setIsModalVisible(false);
    setInputDescription("");
  };

  return (
    <>
      {/* Header Row */}
      <View style={todoInputStyles.headerContainer}>
        <Text style={todoInputStyles.title}>Todo App</Text>
        <TouchableOpacity onPress={openDetailModal} activeOpacity={0.7}>
          <Ionicons name="add-circle-outline" size={32} color="#7B68EE" />
        </TouchableOpacity>
      </View>

      {/* Modal for Adding Task */}
      <Modal visible={isModalVisible} transparent={true} animationType="slide" onRequestClose={closeModal}>
        <View style={todoInputStyles.modalOverlay}>
          <View style={todoInputStyles.modalContent}>
            <View style={todoInputStyles.modalHeader}>
              <Text style={todoInputStyles.modalTitle}>Add Task</Text>
              <TouchableOpacity onPress={closeModal} style={todoInputStyles.closeButton}>
                <Ionicons name="close" size={24} color="#666666" />
              </TouchableOpacity>
            </View>

            <View style={todoInputStyles.modalBody}>
              <Text style={todoInputStyles.fieldLabel}>Task Title *</Text>
              <TextInput
                style={todoInputStyles.modalTitleInput}
                value={inputTitle}
                onChangeText={setInputTitle}
                placeholder="Enter task title"
                maxLength={50}
              />
              <Text style={todoInputStyles.characterCount}>{inputTitle.length}/50</Text>

              <Text style={todoInputStyles.fieldLabel}>Description (Optional)</Text>
              <TextInput
                style={todoInputStyles.modalDescriptionInput}
                value={inputDescription}
                onChangeText={setInputDescription}
                placeholder="Enter task description..."
                multiline={true}
                numberOfLines={4}
                maxLength={200}
                textAlignVertical="top"
              />
              <Text style={todoInputStyles.characterCount}>{inputDescription.length}/200</Text>
            </View>

            <View style={todoInputStyles.modalFooter}>
              <TouchableOpacity style={todoInputStyles.cancelButton} onPress={closeModal} activeOpacity={0.7}>
                <Text style={todoInputStyles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[todoInputStyles.saveButton, !inputTitle.trim() && todoInputStyles.disabledSaveButton]}
                onPress={handleDetailedAdd}
                disabled={!inputTitle.trim()}
                activeOpacity={0.7}
              >
                <Text style={[todoInputStyles.saveButtonText, !inputTitle.trim() && todoInputStyles.disabledSaveButtonText]}>
                  Add Task
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default TodoInput;
