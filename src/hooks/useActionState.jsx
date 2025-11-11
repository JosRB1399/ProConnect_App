import { useState } from "react";

// ⚡ Simulación del hook useActionState de React 19
export default function useActionState(action, initial) {
  const [state, setState] = useState({
    isPending: false,
    data: initial,
    error: null
  });

  const runAction = async (formData) => {
    setState({ ...state, isPending: true });

    try {
      const data = await action(formData);
      setState({ isPending: false, data, error: null });
      return data;
    } catch (err) {
      setState({ isPending: false, data: null, error: err.message });
    }
  };

  return [runAction, state];
}
