import { ToastContainer } from "react-toastify";
import Navbar from './components/Navbar/Navbar.jsx'
import Admin from './pages/Admin/Admin.jsx'
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div>
      <ToastContainer/>
      <Navbar/>
      <Admin/>
    </div>
  );
}

export default App;