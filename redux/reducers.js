import { ADD_ITEM } from './actions';

// starting with empty list
const startingState = {
  items: []
};

// handles what happens when actions are dispatched
function listReducer(state = startingState, action) {
  if (action.type === ADD_ITEM) {
    // don't mutate original state - create new array with existing + new item
    const newItems = [...state.items, action.payload];
    return {
      ...state,
      items: newItems
    };
  }
  
  // if we don't recognize the action, just return current state
  return state;
}

export default listReducer;