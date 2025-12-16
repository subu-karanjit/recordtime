import Business from "./Business";
import Check from "./Check";

const Aboutus = () => {
  return (
    <div>
      <div className="container flex flex-col items-center gap-6 py-5 px-4 sm:px-12 lg:px-5 text-center w-full overflow-hidden ">
        <div className="flex flex-col md:flex-row items-center gap-10 py-20 px-4 w-full relative">
          <div className="md:w-1/2 ">
            <h1 className="text-3xl  md:text-6xl font-bold text-black md:text-left font-jost text-center ">
              An Innovative {""}
              <span className="text-blue-400 underline">
                {""}Business Management Software
              </span>
              <br />
              <br />
            </h1>
            <p className="md:text-2xl text-xl m:text-lg font-medium text-gray-400 md:text-left font-display text-center ">
              Record TIME was initially used as management software for the
              construction industry to digitalise docketing and remote
              approvals. However, as time goes on, Record TIME expands its
              potential features and unfolds into an extensive business
              management software that also serves different industries.
            </p>
          </div>
          <div className="md:w-1/2 relative overflow-hidden flex justify-center">
            <img
              src="image1.webp"
              alt="digital forms"
              className="w-full max-w-xl translateX(50%) md:ml-50 right-0 top-0 h-full object-cover rounded-xl md:translate-x-8 lg:translate-x-14 "
            />
          </div>
        </div>

        <div>
          <a
            href=""
            className="text-sm max-sm:hidden flex items-center gap-2 bg-black text-white px-6 py-5 rounded-1xl  cursor-pointer hover:scale-103 font-bold font-display"
          >
            Start Your Free Trial
          </a>
        </div>
        <h1 className="text-2xl sm:text-xl md:text-3xl font-bold text-gray-400  md:text-right text-center  font-display">
          Maximizing Efficiency with a Business Management System
        </h1>
        <div className="flex justify-around flex-wrap my-[15px]">
          <img
            src="cons1.webp"
            alt=""
            className="flex-wrap  w-[320px] h-[300px]"
          />
          <img
            src="cons2.webp"
            alt=""
            className="flex-wrap  w-[320px] h-[300px]"
          />
          <img
            src="cons3.webp"
            alt=""
            className="flex-wrap  w-[320px] h-[300px] "
          />
          <img
            src="cons4.webp"
            alt=""
            className="flex-wrap w-[320px] h-[300px] "
          />
        </div>
        <p className="  font-medium text-gray-400 text-left font-display md:text-2xl text-xl">
          Record TIME is designed to optimise every area of your business
          operations, from employee time tracking and project management to
          invoicing and digital docketing. With this business management, not
          only can you have full control over your business process, but you can
          also increase productivity and achieve outstanding results.
        </p>
        <br />
        <br />
      </div>
      <Business />
      <Check />
    </div>
  );
};

export default Aboutus;
