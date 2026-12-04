import AsyncStorage from "@react-native-async-storage/async-storage";
import { configureStore, type Reducer } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
  type PersistConfig,
  type Storage,
} from "redux-persist";
import { cartReducer } from "./cartSlice";
import type { CartState } from "./types";

const cartStorage: Storage = {
  getItem: (key) => AsyncStorage.getItem(key),
  setItem: (key, value) => AsyncStorage.setItem(key, value),
  removeItem: (key) => AsyncStorage.removeItem(key),
};

const cartPersistConfig: PersistConfig<CartState> = {
  key: "cart",
  storage: cartStorage,
  version: 1,
  whitelist: ["items"],
};

const persistedCartReducer = persistReducer(
  cartPersistConfig,
  cartReducer as Reducer<CartState>,
);

export const store = configureStore({
  reducer: {
    cart: persistedCartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
