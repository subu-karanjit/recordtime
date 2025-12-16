const Concrete = () => {
  return (
    <div className="container flex flex-col items-center gap-6 py-5 px-4 sm:px-12 lg:px-5 text-center w-full overflow-hidden ">
      <div className="flex flex-col md:flex-row items-center gap-10 py-20 px-4 w-full ">
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black font-jost leading-tight text-left">
            Automating
            <span className="text-blue-400">
              Concrete Construction Business with Digital Docketing App
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-base font-medium text-gray-500 font-display mt-6 leading-relaxed text-left">
            Are you in the concreting industry and looking for an all-in-one
            software solution to organise your concrete work on the jobsite?
            Look no further! Record Time is here to revolutionise how you manage
            your concrete construction services.
          </p>
          <p className="text-base sm:text-lg md:text-base font-medium text-gray-500 font-display mt-6 leading-relaxed text-left">
            Record Time offers users flexibility and accessibility on the go
            through its availability as both a mobile app and a website. Not
            only can concrete contractors can access all the project information
            in a single dashboard, but also make updates and remain in touch
            with their team from any device.
          </p>

          <a
            href="#"
            className="inline-block mt-8 px-6 py-3 sm:px-8 sm:py-4 bg-black text-white rounded-xl text-sm sm:text-base font-bold hover:scale-105 transition"
          >
            Read More
          </a>
        </div>
        <div className="w-full md:w-1/2 relative">
          <img
            src="image40.webp"
            alt=""
            className="w-full h-auto object-cover rounded-xl md:translate-x-8 lg:translate-x-14"
          />
        </div>
      </div>
      <div className="w-full px-4 sm:px-10 lg:px-24 py-10 space-y-10">
        <h3 className="text-2xl sm:text-4xl md:text-xl font-bold text-black font-jost text-left">
          Improve Productivity, Efficiency, and Communication
        </h3>
        <p className="text-base sm:text-lg md:text-base font-medium text-gray-500 font-display leading-relaxed text-left">
          Concreting companies often have numerous subcontractors. Record TIME
          assists in overseeing these subcontractors by monitoring their
          performance and ensuring their alignment with project objectives and
          deadlines. As a consequence, it fosters effective teamwork and
          accountability. Furthermore, Record TIME eliminates the need for
          manual and repetitive tasks, reducing human errors and enhancing
          overall efficiency and productivity.
        </p>
      </div>
      <div className="bg-gray-100">
        <h1 className="text-2xl sm:text-lg md:text-3xl font-bold text-black text-center font-jost">
          Experience the Seamless {""}
          <span className="text-blue-400 ">Concrete Contracting</span>
          <br />
          <br />
        </h1>
        <img src="image41.webp" alt="" />
      </div>
      <div className="w-full px-4 sm:px-10 lg:px-24 py-10 space-y-10">
        <h3 className="text-2xl sm:text-4xl md:text-xl font-bold text-black font-jost text-left">
          The Unified Docketing App for Concreteing Companies
        </h3>
        <p className="text-base sm:text-lg md:text-base font-medium text-gray-500 font-display leading-relaxed text-left">
          Concreting companies often have numerous subcontractors. Record TIME
          assists in overseeing these subcontractors by monitoring their
          performance and ensuring their alignment with project objectives and
          deadlines. As a consequence, it fosters effective teamwork and
          accountability. Furthermore, Record TIME eliminates the need for
          manual and repetitive tasks, reducing human errors and enhancing
          overall efficiency and productivity.
        </p>
        <p className="text-base sm:text-lg md:text-base font-medium text-gray-500 font-display leading-relaxed text-left">
          Within the concrete industry, prioritising safety is of utmost
          importance, and effective incident reporting plays a vital role in
          maintaining a secure work environment. Therefore, Record TIME
          facilitates the creation of digital incident reports, enabling users
          to swiftly report and document any accidents or injuries. By
          streamlining the reporting process, contractors can ensure that
          incidents are promptly addressed, leading to faster responses and
          maintenance. Another valuable aspect of Record TIME is its digital
          docketing approach, which provides a centralised platform for
          organising, storing, and accessing critical project documents.
          Overall, with Record TIME contractors can easily assign tasks to
          employees, monitor their progress, track equipment, and communicate
          instantly resulting in the enhancement of overall project management
          efficiency.
        </p>
      </div>
      <div>
        <img
          src="image42.webp"
          alt=""
          className="w-full max-w-5xl h-auto object-contain"
        />
      </div>
      <div className="flex flex-col items-center gap-8 py-12 px-4 sm:px-12 lg:px-24 text-center w-full overflow-hidden bg-blue-950">
        <h3 className="text-2xl sm:text-3xl md:text-xl font-bold text-gray-400 font-display tracking-widest">
          CHECK OUT OUR MOBILE APPS
        </h3>

        <h4 className="text-3xl sm:text-4xl md:text-3xl font-bold text-white font-jost">
          Download the Record TIME App Today:
        </h4>

        <div className="flex flex-col sm:flex-row gap-6 mt-6">
          <a
            href="#"
            className="flex items-center gap-4 bg-transparent text-white px-6 py-4 rounded-xl cursor-pointer hover:scale-105 font-bold border border-white shadow-lg transition"
          >
            <img src="apple.svg" alt="App Store" className="h-12 w-auto" />
            <div className="text-left">
              <span className="block text-sm">Download on the</span>
              <span className="block text-base font-bold">App Store</span>
            </div>
          </a>

          <a
            href="#"
            className="flex items-center gap-4 bg-transparent text-white px-6 py-4 rounded-xl cursor-pointer hover:scale-105 font-bold border border-white shadow-lg transition"
          >
            <img src="google.png" alt="Play Store" className="h-12 w-auto" />
            <div className="text-left">
              <span className="block text-sm">Get it on</span>
              <span className="block text-base font-bold">PlayStore</span>
            </div>
          </a>
        </div>

        <div className="mt-10 w-full flex justify-center">
          <img
            src="image 6.webp"
            alt="App Preview"
            className="w-full max-w-3xl h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Concrete;
