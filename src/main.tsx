import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import "./assets/css/global.css";
import RouterConfig from "./config/router.config";
import AuthProvider from "./context/provider/auth.provider";
import { Provider } from "react-redux";
import { store } from "./config/store";



createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Context provider */}
    <AuthProvider>
      {/* Redux provider */}
      <Provider store={store}>        
        <RouterConfig />
      </Provider>
    </AuthProvider>
  </StrictMode>
);