const Footer = () => {
  return (
    <footer className="container bg-gray-100 px-4 md:px-16 lg:px-28 ">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <img src="recordtime.png" alt="" className="h-12 w-auto" />

          <p className="text-gray-600 text-left">
            Record TIME is a digital forms and dockets tool that will replace
            your tedious paper systems with it's digital docketing approach. You
            can access it through you mobile and use it to digitise your
            business effortlessly.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-bold mb-4">Company</h2>
          <ul>
            <li>
              <a
                href="Aboutus"
                className="hover:underline text-gray-600 cursor-pointer underline"
              >
                About Us
              </a>{" "}
              <br />
            </li>
            <li>
              <a
                href="Blog"
                className="hover:underline text-gray-600 cursor-pointer underline"
              >
                Blog
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold mb-4">Resources</h2>
          <ul>
            <li>
              <a
                href=""
                className="hover:underline text-gray-600 cursor-pointer underline"
              >
                Contact Us
              </a>{" "}
              <br />
            </li>
            <li>
              <a
                href=""
                className="hover:underline text-gray-600 cursor-pointer underline"
              >
                Terms of Use
              </a>
            </li>
            <li>
              <a
                href=""
                className="hover:underline text-gray-600 cursor-pointer underline"
              >
                License Agreement
              </a>
            </li>
            <li>
              <a
                href=""
                className="hover:underline text-gray-600 cursor-pointer underline"
              >
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div></div>
    </footer>
  );
};

export default Footer;
