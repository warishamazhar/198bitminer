import React from "react";
//import appLogo from "../../assets/auravest-logo.png"
import appLogo from "../../assets/198bit.png";
import { useNavigate } from "react-router-dom";
import { LandingRouters } from "../../constants/routes";
import { UserPlus, LogIn } from "lucide-react";

const Header1 = () => {
  const navigate = useNavigate();
  return (
    <>
      {/* Mobile Header */}
      <header className="flex lg:hidden fixed top-0 left-0 py-2 right-0 z-50 bg-rich-black backdrop-blur-lg h-24 items-center justify-between px-4 border-b border-delft-blue">
        <div className="flex items-center space-x-3">
         <img 
  src={appLogo} 
  className="h-20 md:h-20 cursor-pointer" 
  alt="198bit miner Logo" 
  onClick={() => navigate(LandingRouters.DASHBOARD)} 
/>

          {/* <span className="text-xl font-bold text-ecru">198BIT MINER</span> */}
        </div>

        <div className="flex items-center gap-3">
          <button 
            className="btn-secondary px-4 h-10 rounded-xl text-ecru hover:border-chamoisee transition-all duration-200 flex items-center gap-2 text-sm"
            onClick={() => navigate(LandingRouters.USER_REGISTER)}
          >
            <UserPlus className="w-4 h-4" />
            Sign up
          </button>
          <button 
            className="btn-primary px-4 h-10 rounded-xl text-space-cadet hover:shadow-lg hover:shadow-chamoisee/30 transition-all duration-200 flex items-center gap-2 text-sm"
            onClick={() => navigate(LandingRouters.USER_LOGIN)}
          >
            <LogIn className="w-4 h-4" />
            Login
          </button>
        </div>
      </header>

      {/* Desktop Header */}
      <header className="hidden lg:flex fixed py-2 top-0 left-0 right-0 z-50 bg-rich-black/80 backdrop-blur-xl h-20 items-center justify-between px-8 border-b border-delft-blue">
        <div className="flex items-center gap-3">
          <div className="relative cursor-pointer" onClick={() => navigate(LandingRouters.DASHBOARD)}>
            <div className="absolute inset-0 bg-gradient-to-r from-chamoisee via-ecru to-chamoisee blur-2xl opacity-20"></div>
           <img 
  src={appLogo} 
  className="h-24 xl:h-30 cursor-pointer relative z-12" 
  alt="198 BIT MINER Logo" 
/>

          </div>
          {/* <span className="text-2xl font-bold text-ecru">198BIT MINER</span> */}
        </div>

        <div className="flex items-center gap-4">
          <button 
            className="btn-secondary px-6 h-10 rounded-xl text-ecru hover:border-chamoisee hover:bg-chamoisee/10 transition-all duration-200 flex items-center gap-2"
            onClick={() => navigate(LandingRouters.USER_REGISTER)}
          >
            <UserPlus className="w-4 h-4" />
            Sign up
          </button>
          <button
  className="
    px-4 h-10 rounded-xl
    bg-black
    text-white
    border border-purple-700
    flex items-center gap-2 text-sm
    transition-all duration-200
    hover:bg-gradient-to-r hover:from-purple-700 hover:to-blue-600
    hover:shadow-lg hover:shadow-purple-500/30
  "
  onClick={() => navigate(LandingRouters.USER_LOGIN)}
>
  <LogIn className="w-4 h-4 text-white" />
  Login
</button>




        </div>
      </header>
    </>
  );
};

export default Header1;