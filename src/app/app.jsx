import React from "react";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { AppRouter } from "./router/AppRouter";

import { Header } from "../widgets/header";
import { Footer } from "../widgets/footer";

import "./styles/app.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5000,
      retry: 1,
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="app-root">
          <Header />
          <AppRouter />
          <Footer />
        </div>
      </BrowserRouter>

      <ReactQueryDevtools />
    </QueryClientProvider>
  );
};

export default App;
