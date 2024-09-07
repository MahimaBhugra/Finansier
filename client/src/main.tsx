// import * as React from "react";
import * as ReactDOM from 'react-dom/client'
import App from './App.tsx';
import './index.css';
import {Provider }from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { api } from './state/api.ts';

export const store = configureStore({ 
  reducer: { [api.reducerPath]: api.reducer }, //api.reducer refers to the automatically generated reducer created by Redux Toolkit Query (RTK Query) for the api slice.It handles the API related state
  middleware: (getDefault) => getDefault().concat(api.middleware),
});
//it will help us make it work
setupListeners(store.dispatch);

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
 <Provider store={store}>
    <App />
  </Provider>,
)
