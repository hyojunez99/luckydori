import Gnb from "./Gnb";
import logoImg from "../../assets/images/logo.png";
import { AiOutlineShoppingCart } from "react-icons/ai";
import "./Header.scss";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <div className="header-top">
        <Link to="/">
          <img src={logoImg} alt="luckydori 로고 이미지" />
        </Link>
        <Link to="/cart">
          <AiOutlineShoppingCart className="cart-icon" />
        </Link>
      </div>
      <Gnb />
    </header>
  );
};

export default Header;
