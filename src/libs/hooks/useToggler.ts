import { useState } from "react";
import { useEventCallback } from "@mui/material";

type UseTogglerProps<T> = {
  initialOn: boolean;
  initialValue: T;
};

function useToggler<T>(props?: UseTogglerProps<T>) {
  const [s, setS] = useState({
    on: props?.initialOn ?? false,
    value: props?.initialValue,
  });

  return {
    on: s.on,
    off: !s.on,
    value: s.value,

    toggle: useEventCallback(() => setS((x) => ({ ...x, on: !x.on }))),

    toggleWithValue: useEventCallback((value: T) =>
      setS((x) => ({ on: !x.on, value: !x.on ? value : undefined }))
    ),

    open: useEventCallback(() => setS((x) => ({ ...x, on: true }))),

    openWithValue: useEventCallback((value: T) => setS({ on: true, value })),

    close: useEventCallback(() => setS((x) => ({ ...x, on: false }))),
  };
}

export default useToggler;
