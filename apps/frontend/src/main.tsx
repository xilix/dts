import { createRoot } from "react-dom/client";
import { QueryClientProvider } from '@tanstack/react-query';
import { App } from './App';
import { queryClient } from "./queryClient";

const Main = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  )
};

createRoot(document.getElementById("app")!).render(<Main />);
