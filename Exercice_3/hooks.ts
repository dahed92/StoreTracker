import { useDispatch, useSelector, useStore } from "react-redux";
import { selectCartItems, selectCartTotal } from "./selectors";
import type { AppDispatch, AppStore, RootState } from "./store";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppStore = useStore.withTypes<AppStore>();

export const useCartItems = (): RootState["cart"]["items"] =>
  useAppSelector(selectCartItems);

export const useCartTotal = (): number => useAppSelector(selectCartTotal);
