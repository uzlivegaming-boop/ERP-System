import { ToastContainer } from "react-toastify/unstyled";
import "./App.css";
import Providers from "./providers";
import { routes } from "./routes";
import { RouterProvider } from "react-router-dom";
function App() {
  return (
    <Providers>
      <>
        <ToastContainer />
        <RouterProvider router={routes} />
      </>
    </Providers>
  );
}

export default App;
