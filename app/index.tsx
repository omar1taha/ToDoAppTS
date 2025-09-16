import { SafeAreaView, StatusBar, StyleSheet } from "react-native";
import TodoApp from "./components/toDo/toDoMain/ToDoMain";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4A90E2" />
      <TodoApp />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
});
