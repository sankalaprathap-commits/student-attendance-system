import { FaMoon } from "react-icons/fa";
import { useEffect } from "react";

function Navbar() {

  const toggleTheme = () => {

    document.body.classList.toggle(
      "dark-theme"
    );

  };

  return (

    <div className="navbar">

      <h3>
        Welcome,
        {
          localStorage.getItem(
            "name"
          )
        }
      </h3>

      <button
        onClick={toggleTheme}
      >
        <FaMoon />
      </button>

    </div>

  );

}
const toggleTheme = () => {

  document.body.classList.toggle(
    "dark-theme"
  );

  const isDark =
  document.body.classList.contains(
    "dark-theme"
  );

  localStorage.setItem(
    "theme",
    isDark
      ? "dark"
      : "light"
  );
  useEffect(() => {

  const theme =
  localStorage.getItem(
    "theme"
  );

  if(theme === "dark") {

    document.body.classList.add(
      "dark-theme"
    );

  }

}, []);
<h4>
 {localStorage.getItem("name")}
 ({localStorage.getItem("role")})
</h4>

};

export default Navbar;