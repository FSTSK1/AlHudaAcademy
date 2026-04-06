import { useUser } from "./context/UserContext";
import AppRoutes from "./routes/AppRoutes";
import Loader from "./components/Loader";

function App() {
  const { loading } = useUser();
  if (loading) return <Loader />;
  return <AppRoutes />;
}

export default App;
