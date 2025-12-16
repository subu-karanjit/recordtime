const PlantManagement = () => {
  return (
    <div className="container flex flex-col items-center gap-6 py-5 px-4 sm:px-12 lg:px-5 text-center w-full overflow-hidden ">
      <div className="flex flex-col md:flex-row items-center gap-10 py-20 px-4 w-full">
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black font-jost leading-tight text-left">
            Industrial
            <span className="text-blue-400">
              {" "}
              Plant and Equipment Management Software
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-lg font-medium text-gray-500 font-display mt-6 leading-relaxed text-left">
            Many construction companies attempt to rely solely on "pen and
            paper" or spreadsheets leading to ineffective maintenance plans.
            Both methods are difficult to manage, resulting in information being
            lost or forgotten. Failing to manage plants and equipment can have a
            serious effect on productivity. The proper utilisation and
            maintenance of assets and inventory are crucial for improving
            productivity, and ensuring the safety of workers on-site. Hence,
            Record TIME is providing an innovative plant and equipment
            management software solution to simplify this process. With Record
            TIME management software, you can effortlessly list, schedule,
            easily access, track and manage your plant and equipment in real
            time, ensuring optimal productivity and resource allocation
          </p>

          <a
            href="#"
            className="inline-block mt-8 px-6 py-3 sm:px-8 sm:py-4 bg-black text-white rounded-xl text-sm sm:text-base font-bold hover:scale-105 transition"
          >
            Read More
          </a>
        </div>
        <div className="w-full md:w-1/2 relative overflow-hidden">
          <img src="step7.webp" alt="" className="block w-full max-w-sm" />
        </div>
      </div>
      <div className="bg-gray-100">
        <h1 className="text-4xl sm:text-2xl md:text-3xl font-bold text-black text-center font-jost">
          Easy-to-Use Plant and Equipment Management Software
        </h1>
        <br />
        <h1 className="text-4xl sm:text-2xl md:text-3xl font-bold text-black text-center font-jost">
          Create Comprehensive Management Listings with Real Time Data
        </h1>
        <p className="text-base sm:text-lg md:text-lg font-medium text-gray-500 font-display mt-6 leading-relaxed text-center">
          Record TIME allows users to create a comprehensive list of plants
          (equipment, machinery, vehicles) required for the construction site.
          Additionally, each plant entry can include details such as equipment
          type, model, capacity, and any specific attributes. With this
          management software, users can specify the type of equipment or
          machinery, for instance: excavators, cranes, bulldozers, concrete
          mixers, scaffolding, generators, etc with this single source.
          Moreover, this categorisation helps in asset management and organising
          the plants based on their functionality and purpose. Users can easily
          access Record TIME for better plant management as no manual work is
          required and templates are customisable.
        </p>

        <img src="step5.webp" alt="" />
      </div>
      <div className="flex flex-col md:flex-row items-center gap-5 w-full space-y-10 py-5 px-4 sm:px-12 lg:px-24  ">
        <div className="md:w-1/2">
          <h2 className="text-black text-xl sm:text-2xl font-display text-right font-bold">
            Enhance Safety and Compliance: Pre Start
          </h2>
          <h2 className="text-black text-xl sm:text-2xl font-display text-right font-bold">
            Checklist Templates for Plant Equipment
          </h2>

          <p className="text-black font-display text-xl sm:text-xl mt-4 text-left">
            Our equipment management software empowers contractors,
            sub-contractors, and project managers to monitor every aspect of
            plant and equipment. In addition, it enables real time tracking of
            equipment utilisation, maintenance management, and workforce
            allocation.
          </p>
          <br />
          <p className="text-black font-display text-xl sm:text-xl mt-4 text-left">
            Further, this management system offers a comprehensive list of pre
            start checklist templates for various types of plants (equipment
            like excavator, vehicle, forklift, truck or ewp). Certainly, users
            can go through the checklist before using a particular plant to
            ensure it is in proper working condition and meets the necessary
            safety standards in real time.
          </p>
          <br />
          <p className="text-black font-display text-xl sm:text-xl mt-4 text-right font-bold">
            Make sure that every plant or equipment on your construction work is
            in good condition and safe to work.
          </p>
          <a
            href="#"
            className="inline-block mt-8 px-6 py-3 sm:px-8 sm:py-4 bg-black text-white rounded-xl text-sm sm:text-base font-bold hover:scale-105 transition"
          >
            Contact Us
          </a>
        </div>
        <img src="step6.webp" alt="" className="block w-full max-w-xl " />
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

export default PlantManagement;
