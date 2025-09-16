import { StyleSheet } from 'react-native';

export const todoItemStyles = StyleSheet.create({
    // Main Container
    container: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        marginVertical: 5,
        padding: 15,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.08,
        shadowRadius: 2.22,
        elevation: 3,
        minHeight: 60,
    },
    completedContainer: {
        opacity: 0.7,
        backgroundColor: '#F8F8F8',
    },

    // Checkbox Section
    checkboxContainer: {
        marginRight: 15,
        marginTop: 2,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#FF6B6B',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    checkedBox: {
        backgroundColor: '#FF6B6B',
        borderColor: '#FF6B6B',
    },

    // Content Section
    contentContainer: {
        flex: 1,
        marginRight: 15,
    },
    todoTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333333',
        lineHeight: 22,
        marginBottom: 4,
    },
    todoDescription: {
        fontSize: 14,
        color: '#666666',
        lineHeight: 20,
        fontStyle: 'italic',
    },

    // Completed State Styles
    completedText: {
        textDecorationLine: 'line-through',
        color: '#999999',
    },
    completedDescription: {
        textDecorationLine: 'line-through',
        color: '#BBBBBB',
    },

    // Delete Button
    deleteButton: {
        padding: 5,
        borderRadius: 15,
        backgroundColor: '#FFF0F0',
        marginTop: 2,
    },
});