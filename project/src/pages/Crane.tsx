const Crane = () => {
  return (
    <div className="container flex flex-col items-center gap-6 py-5 px-4 sm:px-12 lg:px-5 text-center w-full overflow-hidden ">
      <div className="flex flex-col md:flex-row items-center gap-10 py-20 px-4 w-full ">
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black font-jost leading-tight text-left">
            Build a Solid Foundation for
            <span className="text-blue-400">Crane and Rigging</span>
            Services
          </h1>
          <p className="text-base sm:text-lg md:text-base font-medium text-gray-500 font-display mt-6 leading-relaxed text-left">
            For Crane and Rigging businesses with multiple contractors and
            equipment, scheduling and tracking can often be a complex task.
            Therefore, Record TIME offers an all-in-one solution to streamline
            this process, enhancing how your business operates with competitive
            advantages in the crane industry.
          </p>
          <p className="text-base sm:text-lg md:text-base font-medium text-gray-500 font-display mt-6 leading-relaxed text-left">
            Implementing Record TIME will revolutionise your business management
            practices. By automating manual processes, optimising how resources
            are allocated, and improving coordination, your crane and rigging
            business can become more productive. Consequently, this can help
            reduce administrative tasks and increase profits by refining your
            business processes.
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
            src="image43.webp"
            alt=""
            className="w-full h-auto object-cover rounded-xl md:translate-x-8 lg:translate-x-14"
          />
        </div>
      </div>
      <div className="bg-gray-100">
        <h1 className="text-base sm:text-lg md:text-3xl font-bold text-black text-center font-jost">
          Optimise Equipment Utilisation, Enhance Dispatch Decision-Making and
          Eliminate the Use of Paper Documents.
          <br />
          <br />
        </h1>
        <img src="image44.webp" alt="" />
      </div>
      <div className="flex flex-col md:flex-row items-center gap-5 w-full space-y-10 py-5 px-4 sm:px-12 lg:px-24 ">
        <div className="md:w-1/2">
          <h2 className="text-black text-lg font-display text-right font-bold">
            Crane Rigging Schedule and Checklist: Achieving Maximum Efficiency
          </h2>

          <p className="text-black font-display text-lg sm:text-base mt-4 text-right">
            Crane and rigging require careful planning, coordination, and
            execution to ensure the safety of workers and the efficient
            completion of the task. Hence, our innovative construction software
            is here to ensure that all safety regulations and best practices are
            followed. In addition, it can provide checklists, safety guidelines,
            and real time monitoring of working operations. Also, it can alert
            operators and supervisors of potential safety risks, allowing for
            timely interventions and preventing accidents.
          </p>
          <br />
          <p className="text-black font-display text-lg sm:text-base mt-4 text-right">
            In addition, site manager can stay updated with automatic
            notifications when someone enters or exits the virtual boundaries of
            a job site. This feature adds an extra layer of security and helps
            maintain a safe and controlled environment, which is crucial for
            effective construction management.
          </p>
          <br />
          <p className="text-black font-display text-lg sm:text-base mt-4 text-right font-bold">
            Contact us today to learn more about how our construction software
            can benefit your heavy civil construction company. Let us be your
            trusted partner in organising your operations and driving success.
            crane and rigging scheduling with record time
          </p>
        </div>
        <img src="image45.webp" alt="" className="block w-full max-w-xl " />
      </div>
      <div className="w-full px-4 sm:px-10 lg:px-24 py-10 space-y-10">
        <h3 className="text-2xl sm:text-4xl md:text-xl font-bold text-black font-jost text-left">
          Documentation and Reporting
        </h3>
        <p className="text-base sm:text-lg md:text-base font-medium text-black font-display leading-relaxed text-left">
          Rigging operations involve various documentation requirements.
          Firstly, there are lift plans, permits, and inspection reports.
          However, manual documentation can be time-consuming and prone to
          errors. Our crane and rigging contractor software can automate the
          creation and storage of such documents, ensuring accuracy and easy
          retrieval. Additionally, it can generate comprehensive reports on lift
          histories, maintenance records, and safety compliance. These reports
          provide valuable insights for project management and regulatory
          compliance, giving your crane operations a competitive edge.
        </p>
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

export default Crane;
