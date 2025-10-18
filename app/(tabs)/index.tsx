// main screen for the list app - 
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from '@/redux/actions';

function HomeScreen() {
  // just need this for controlling the input field
  const [text, setText] = useState('');
  
  // get our list from redux store
  const listItems = useSelector((state: any) => state.list.items);
  const dispatch = useDispatch();

  // when user presses add button
  function handleAdd() {
    if (text && text.trim() !== '') {
      dispatch(addItem(text.trim()));
      setText(''); // reset input
    }
  }

  // render individual list items
  function renderListItem({ item, index }: { item: string; index: number }) {
    return (
      <View style={styles.listItem}>
        <Text style={styles.listItemText}>{index + 1}. {item}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📝 My Redux List</Text>
      </View>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Enter a new item..."
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleAdd}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.listContainer}>
        <Text style={styles.listTitle}>Items ({listItems.length})</Text>
        <FlatList
          data={listItems}
          renderItem={renderListItem}
          keyExtractor={(item, index) => index.toString()}
          style={styles.flatList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No items yet. Add one above! 🎯</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

export default HomeScreen;

// basic styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  header: {
    padding: 20,
    backgroundColor: '#6366f1'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center'
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 10,
    // simple shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    marginRight: 10
  },
  addButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: 'center'
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  },
  listContainer: {
    flex: 1,
    margin: 15
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333'
  },
  flatList: {
    flex: 1
  },
  listItem: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 5,
    borderRadius: 6,
    // keep shadows simple
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1
  },
  listItemText: {
    fontSize: 16,
    color: '#333'
  },
  emptyContainer: {
    padding: 30,
    alignItems: 'center'
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center'
  }
});