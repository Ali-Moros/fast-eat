import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOrder";

function Header() {
  return (
    <header>
      <Link to="/">Fast Eat</Link>
      <SearchOrder />
      <p>The Food Order</p>
    </header>
  );
}

export default Header;
