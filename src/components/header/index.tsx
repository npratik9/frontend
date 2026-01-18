import logo from "../../assets/images/logo.png";

// named exports
export const HeaderComponent = () => {
  return (
    <>
      <header className="w-full flex flex-col bg-teal-900/10">
        <div className="flex w-full items-center justify-center h-10 bg-teal-900 text-white">
          <p>The best Solution you can get from....</p>
        </div>

        <div className="flex h-20 items-center justify-between mx-30">
          <nav className="w-2/3 flex items-center bg-blend-multiply">
            <img
              src={logo}
              alt=""
              className="size-20 rounded-full bg-blend-multiply"
            />

            <ul className="flex gap-5">
              <li>Home</li>
              <li>Category</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </nav>
          <div className="w-1/3 flex gap-10">
            <a
              href=""
              className="text-teal-950 hover:text-teal-900 hover:underline hover:scale-98 font-semibold "
            >
              Login
            </a>
            <a
              href=""
              className="text-teal-950 hover:text-teal-900 hover:underline hover:scale-98 font-semibold "
            >
              Register
            </a>
          </div>
        </div>
      </header>
    </>
  );
};

// export default HeaderComponent; // default exports