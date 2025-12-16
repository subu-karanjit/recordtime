import { useState } from "react";
import Core from "./Core";
import Success from "./Success";
import Check from "./Check";

const Hero = () => {
  const [email, setEmail] = useState<string>("");

  const isValidEmail = (value: string): boolean => {
    return /\S+@\S+\.\S+/.test(value);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      console.log("Invalid email, action blocked.");
      return;
    }

    alert("Demo request submitted for: " + email);
  };
  return (
    <>
      <section className=" container flex flex-col items-center gap-6 py-5 px-4 sm:px-12 lg:px-5 text-center w-full overflow-hidden pb-4 sm:pb-6">
        <div className="flex flex-col md:flex-row items-center gap-10 py-20 px-4 w-full relative">
          <div className="md:w-1/2">
            <h1 className="text-3xl  md:text-5xl font-bold text-black  font-jost leading-tight md:text-left text-center">
              Digital{" "}
              <span className="text-blue-400 underline">Forms and Dockets</span>{" "}
              at Your Fingertips
            </h1>

            <p className="mt-6 text-lg sm:text-xl md:text-xl font-medium text-gray-400 text-left font-display">
              Record TIME is a one-stop paperless and job scheduling system that
              will digitise and streamline your business. With Record TIME, you
              can build and customise digital forms and dockets with various
              fields and validation rules.
            </p>

            <p className="mt-6 text-lg sm:text-xl md:text-xl font-medium text-gray-400 text-left font-display">
              Additionally, our comprehensive software tool offers real-time
              reporting and analytics features that give you valuable insights
              into the progress of your projects. Embracing technology and
              leveraging convenient software like Record TIME is essential for
              the cross-industry to grow the business sustainably.
            </p>

            <a
              href=""
              className="
      inline-block mt-8 px-6 py-3 sm:px-8 sm:py-4 bg-black text-white rounded-xl text-sm sm:text-base font-bold hover:scale-105 transition"
            >
              Start Your Free Trial
            </a>

            <div className=" flex items-center justify-center flex-wrap gap-10 py-15">
              <img
                src="dockets-with-qr.webp"
                alt=""
                className="max-h-10 sm:max-h-15 "
              />
              <img
                src="remote-approval.webp"
                alt=""
                className="max-h-10 sm:max-h-15"
              />
              <img
                src="compliance-to-standards.webp"
                alt=""
                className="max-h-10 sm:max-h-15"
              />
              <img
                src="daily-work-report.webp"
                alt=""
                className="max-h-10 sm:max-h-15"
              />
            </div>
            <div>
              <p className="text-sm sm:text-lg  text-black font-bold font-display">
                Go Paperless: Simplify Your Work Procedures Using Digital Forms
                and Dockets
              </p>
            </div>
          </div>

          <div className="md:w-1/2 relative overflow-hidden flex justify-center">
            <img
              src="image1.webp"
              alt="digital forms"
              className="w-full max-w-xl translateX(50%) md:ml-90 right-0 top-0 h-full object-cover rounded-xl md:translate-x-8 lg:translate-x-14"
            />
          </div>
        </div>
      </section>

      <Core />

      <div className="bg-blue-950">
        <div className="container ">
          <div className=" flex flex-row items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 text-center w-full  bg-blue-950">
            <div className="absolute">
              <img
                src="image5.webp"
                alt=""
                className="w-full max-w-xs  right-0 top-10 opacity-30 md:opacity-100  md:left-1.5  "
              />
            </div>

            <div className="flex flex-col w-full justify-end pl-[500px] ">
              <h2 className="text-2xl sm:text-xl md:text-2xl font-bold text-white md:text-left font-jost text-center ">
                Try Record TIME's Digital Forms and Dockets Today!
              </h2>
              <br />

              <h5 className="text-xl sm:text-xl md:text-xl font-bold text-gray-300 md:text-left font-display ">
                Enter your email below and we will contact you for a demo
              </h5>
              <br />

              <div className="bg-white rounded-md flex flex-col md:flex-row items-center gap-3 px-4 py-3 w-full max-w-lg ">
                <input
                  type="text"
                  className="text-black w-full outline-none border border-white px-3 py-2 rounded"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <button
                  onClick={handleClick}
                  className="bg-blue-400 cursor-pointer px-5 py-2 text-white font-semibold rounded shadow-lg hover:scale-105 duration-200"
                >
                  Get A Demo Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Success />
      <Check />
    </>
  );
};

export default Hero;
