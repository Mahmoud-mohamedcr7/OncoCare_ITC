import { useCallback, useState } from "react";
import { ToastContext } from "../hooks/useToast";

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3500);
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {toasts.length > 0 && (
        <div className="toast-wrap">
          {toasts.map((item) => (
            <div key={item.id} className="toast-care">
              <i className="bi bi-check2"></i>
              <span>{item.message}</span>
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
}
