export default function Core() {
  return (
    <div className="bg-gray-100">
      <div className="container mx-auto flex flex-col gap-16 py-10 px-4 sm:px-12 lg:px-24">
        <div className="text-center space-y-4">
          <h6 className="text-xs sm:text-sm md:text-lg font-medium text-gray-400 font-display tracking-widest ">
            COMPLETE DIGITAL DOCKETING SOLUTION
          </h6>

          <h4 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black font-jost">
            Core Features of Record TIME
          </h4>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8 ">
          <img
            src="image2.webp"
            alt=""
            className="w-full max-w-xl rounded-lg"
          />

          <div className="md:w-1/2 text-left">
            <h2 className="text-blue-400 text-xl font-display md:text-left text-center">
              1. Easy Templates
            </h2>

            <h3 className="text-2xl sm:text-3xl font-bold font-jost mt-2 md:text-left text-center">
              Digital Forms and Dockets
            </h3>

            <p className="text-gray-500 text-lg mt-4 font-display md:text-left text-center">
              Record TIME allows you to create digital forms and dockets
              template and replicate any paperwork. Design the document to look
              and work exactly the way you want it to work.
            </p>

            <a
              href="#"
              className="inline-block mt-4 text-gray-600 underline hover:text-blue-500 text-lg font-display md:text-left text-center"
            >
              See all features
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row-reverse items-center gap-8">
          <img
            src="image3.webp"
            alt=""
            className="w-full max-w-xl rounded-lg"
          />

          <div className="md:w-1/2 text-left">
            <h2 className="text-blue-400 text-xl font-display md:text-left text-center">
              2. Job Schedule
            </h2>

            <h3 className="text-2xl sm:text-3xl font-bold font-jost mt-2 md:text-left text-center">
              Plant and Employee Management Software
            </h3>

            <p className="text-gray-500 text-lg mt-4 font-display md:text-left text-center">
              Easily schedule your employee & plant. In addition to this, let
              your staff know where, with, who, and how they are working. Make
              changes on the fly and keep track of resource utilisation.
            </p>

            <a
              href="#"
              className="inline-block mt-4 text-gray-600 underline hover:text-blue-500 text-lg font-display md:text-left text-center"
            >
              See all features
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8">
          <img src="image4.webp" alt="" className="block w-full max-w-xs " />

          <div className="md:w-1/2 text-left">
            <h2 className="text-blue-400 text-xl font-display md:text-left text-center">
              3. Designed for Safety
            </h2>

            <h3 className="text-2xl sm:text-3xl font-bold font-jost mt-2 md:text-left text-center">
              Safety & Compliance
            </h3>

            <p className="text-gray-500 text-lg mt-4 font-display md:text-left text-center">
              Use our templating engine to create pre-start checklists, SWMS,
              and risk assessments. Additionally, keep your auditors happy and
              readily ensure your staff is operating safely.
            </p>

            <a
              href="#"
              className="inline-block mt-4 text-gray-600 underline hover:text-blue-500 text-lg font-display md:text-left text-center"
            >
              See all features
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
