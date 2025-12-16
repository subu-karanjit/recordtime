const RemoteApproval = () => {
  return (
    <div className="container flex flex-col items-center gap-6 py-5 px-4 sm:px-12 lg:px-5 text-center w-full overflow-hidden ">
      <div className="flex flex-col md:flex-row items-center gap-10 py-20 px-4 w-full ">
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black font-jost leading-tight text-left">
            <span className="text-blue-400">Remote Approval:</span>
            Simplify Decision-Making Process
          </h1>
          <p className="text-base sm:text-lg md:text-lg  text-black font-display mt-6 leading-relaxed text-left font-bold">
            Field workers often face challenges in obtaining timely approvals
            for their remote work, especially when supervisors, managers, or
            leaders are geographically dispersed. However, the integration of
            Record TIME which facilitates remote approval of digital forms and
            dockets, has emerged as a game-changer. This key feature of Record
            TIME not only enhances workflow efficiency but also addresses
            longstanding issues associated with delays in project timelines and
            communication gaps.
          </p>
          <br />
          <p className="text-base sm:text-lg md:text-lg font-medium text-gray-500 font-display mt-6 leading-relaxed text-left">
            We offer an organised process that enables the project manager to
            review and approve any documents from anywhere, at any time. Once
            the document has been uploaded, the project team members can view,
            analyse, and comment on the documents remotely. Remote participation
            in the approval process ensures that everyone is on the same page.
            Moreover, you can track the whole approval history, including
            remarks, changes, and decisions, which simplifies the process of
            maintaining a detailed record for compliance purposes.
          </p>
          <p className="text-base sm:text-lg md:text-lg font-medium text-gray-500 font-display mt-6 leading-relaxed text-left">
            By digitising the approval process, we eliminate the need for
            physical paperwork and expedite the overall workflow. Moreover, our
            system saves you time, reduces admin work, and speeds up projects.
          </p>
          <a
            href="#"
            className="inline-block mt-8 px-6 py-3 sm:px-8 sm:py-4 bg-black text-white rounded-xl text-sm sm:text-base font-bold hover:scale-105 transition"
          >
            Read More
          </a>
        </div>
        <div className="w-full md:w-1/2 relative overflow-hidden">
          <img src="image31.webp" alt="" className="block w-full max-w-xl" />
        </div>
      </div>
      <div className="flex flex-col justify-center gap-10 py-5 px-4 sm:px-12 lg:px-24 w-full space-y-10 bg-gray-100">
        <div className="flex flex-col md:flex-row items-center gap-5 w-full">
          <img src="image32.webp" alt="" className="block w-full max-w-xs " />

          <div className="md:w-1/2">
            <h2 className="text-black text-lg font-display text-left font-bold">
              Generate Professional Digital Custom Invoices and Obtain Remote
              Approval
            </h2>

            <p className="text-gray-500 font-display text-lg sm:text-base mt-4 text-left">
              Say goodbye to the delays of manual invoice approval processes.
              Effortlessly collaborate and communicate with stakeholders and
              team members through our intuitive platform. No more chasing down
              colleagues for physical signatures or relying on slow email
              threads.
            </p>
            <br />

            <p className="text-gray-500 font-display text-lg sm:text-base mt-4 text-left">
              With Record TIME, you can generate digital custom invoices and
              send them for remote approval. This can be done seamlessly within
              the system itself or, alternatively, by crafting personalised
              emails. Certainly, we are revolutionising how businesses handle
              invoice approvals. We offer fast remote approval and improved
              project management.
            </p>
            <br />
          </div>
        </div>
      </div>
      <div className="bg-gray-200 py-5 px-4 sm:px-12 lg:px-24 w-full space-y-5">
        <h1 className="text-4xl sm:text-2xl md:text-3xl font-bold text-black text-center font-jost">
          Key Benefits of Remote Approval
          <br />
        </h1>
        <img src="image33.webp" alt="" />
      </div>
      <div className="flex flex-col items-center gap-8 py-12 px-4 sm:px-12 lg:px-24 text-center w-full overflow-hidden bg-blue-950 ">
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

export default RemoteApproval;
