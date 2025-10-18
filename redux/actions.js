// actions.js - handles list item actions
// TODO: maybe add delete/edit actions later?

const ADD_ITEM = 'ADD_ITEM'; // action type constant

// creates action to add new item to our list
function addItem(text) {
  return {
    type: ADD_ITEM,
    payload: text
  };
}

export { ADD_ITEM, addItem };