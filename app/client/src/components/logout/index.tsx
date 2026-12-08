import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/auth";
import { Button } from "../form";

const LogOut = () => {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate("/login", { replace: true });
  };
  return <Button onClick={handleLogout} label="Logout" />;
};

export default LogOut;
