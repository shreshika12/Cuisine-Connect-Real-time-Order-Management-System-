import { createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk'; // Use named import
import rootReducer from './reducers'; // Import your root reducer

const store = createStore(rootReducer, applyMiddleware(thunk)); // Apply thunk middleware

export default store;
