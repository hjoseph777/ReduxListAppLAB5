import { configureStore } from '@reduxjs/toolkit';
import listReducer from './reducers';

// setup redux store - pretty straightforward
const store = configureStore({
  reducer: {
    list: listReducer
  }
});

export { store };