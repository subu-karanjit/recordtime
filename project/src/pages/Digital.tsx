const Digital = () => {
  return (
    <div>
      <div className="container flex flex-col items-center gap-6 py-5 px-4 sm:px-12 lg:px-5 text-center w-full overflow-hidden ">
        <div className="flex flex-col md:flex-row items-center gap-10 py-20 px-4 w-full">
          <div className="w-full md:w-1/2">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black font-jost leading-tight text-left">
              Embrace the Future with Digital Docketing
            </h1>

            <p className="text-base sm:text-lg md:text-xl font-medium text-gray-500 font-display mt-6 leading-relaxed text-left">
              Businesses in every industry are actively seeking efficient
              solutions to streamline their operations and eliminate the hassle
              of handling disorganised paperwork. To meet this demand, Record
              Time has brought a remarkable feature called Digital Docketing.
              Whether you work in manufacturing, construction, cleaning,
              transportation, or healthcare, Digital Docketing is here to
              process and drive your business into the digital age.
            </p>

            <a
              href="#"
              className="inline-block mt-8 px-6 py-3 sm:px-8 sm:py-4 bg-black text-white rounded-xl text-sm sm:text-base font-bold hover:scale-105 transition"
            >
              Read More
            </a>
          </div>

          <div className="w-full md:w-1/2 relative overflow-hidden">
            <img
              src="image17.webp"
              alt=""
              className="w-full h-auto object-cover rounded-xl md:translate-x-8 lg:translate-x-14"
            />
          </div>
        </div>
        <div className="bg-gray-200">
          <h1 className="text-4xl sm:text-2xl md:text-3xl font-bold text-black text-center font-jost">
            Why Should You Consider {""}
            <span className="text-blue-400 ">Digital Forms and Dockets?</span>
            <br />
            <br />
          </h1>
          <img src="digital.webp" alt="" />
        </div>
        <div>
          <p className="text-sm sm:text-lg  text-black font-bold font-display mr-120">
            Say goodbye to the paper document chaos and make the switch to
            Digital Docketing today!
          </p>
        </div>
        <div>
          <h3 className="text-3xl sm:text-5xl md:text-2xl font-bold text-black mr-140 font-jost">
            Enhancing Efficiency and Collaboration with Digital Docketing
          </h3>
          <br />
          <p className="text-lg m:text-lg font-medium text-gray-400 text-left font-display ml-40">
            Employees can easily create and submit reports, proof of work, pre
            start checklists, incident reports, and other important documents in
            real-time using digital docketing. This not only eliminates the need
            for physical paperwork but also reduces the chance of errors.
            Moreover, managers can swiftly access and review the dockets through
            digital forms and dockets, enhancing communication, teamwork, and
            decision-making. Overall, Record TIMEs' digital docketing strategy
            significantly improves and streamlines the documentation workflow,
            enabling employees and managers to handle the necessary paperwork in
            their respective industries efficiently in real time.
          </p>
        </div>
        <div className="flex flex-col items-center gap-8 py-10 px-4 sm:px-12 lg:px-24 w-full text-center">
          <h3 className="text-xl sm:text-3xl md:text-xl lg:text-xl font-bold text-black font-jost leading-snug text-left">
            A Comprehensive Overview of Digital Forms and Dockets Templates
          </h3>

          <div className="flex flex-col md:flex-row items-center gap-8 w-full">
            <div className="md:w-1/2">
              <img
                src="image18.webp"
                alt="Digital Forms Overview"
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>

            <div className="md:w-1/2 text-left">
              <p className="text-base sm:text-lg md:text-xl text-gray-500 font-medium leading-relaxed">
                Record TIME's digital forms and docket templates provide a
                well-organised framework for storing, organising, and managing
                docket data. Additionally, you can design your digital forms and
                dockets to look and work exactly the way you want them. Record
                TIME provides a wide variety of pre-designed digital forms and
                docket templates for different purposes. Moreover, users can
                easily modify these templates to meet their unique needs. Apart
                from this, users can also download their dockets into
                professional-looking PDF files with just one click.
              </p>
            </div>
          </div>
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
    </div>
  );
};

export default Digital;
