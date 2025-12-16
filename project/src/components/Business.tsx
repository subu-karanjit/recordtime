export default function Business() {
  return (
    <div className="bg-gray-100">
      <div className="container mx-auto flex flex-col gap-12 py-16 px-4 sm:px-8 lg:px-24">
        <div className="text-center space-y-4">
          <h6 className="text-sm sm:text-lg font-medium text-gray-400 tracking-widest font-display">
            WHY RECORD TIME?
          </h6>

          <h4 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-jost">
            Considered the Best Business Management Software
          </h4>
        </div>

        <p className="text-gray-400 font-display text-base sm:text-lg lg:text-xl max-w-5xl mx-auto text-center">
          At Record Time, we understand the unique requirements of different
          industries, and our system is flexible and adaptive to meet your
          specific requirements. No matter how big or small your company is, our
          system develops with you. Moreover, it offers a solid and dependable
          solution as your company expands. Furthermore, our business management
          software allows you to manage multiple projects from a single
          dashboard. It gives real time updates and instant communication and
          you can remain on top of every aspect of your project with this
          management system. As a result, you can gain a competitive advantage
          as this ensures seamless execution and timely completion.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-8 text-center">
          {["Flexible & Adaptable", "Easy to Use", "Industry Proven"].map(
            (item) => (
              <div
                key={item}
                className="flex items-center gap-3 font-display text-lg font-bold"
              >
                <img src="check.png" className="h-6 w-auto" />
                {item}
              </div>
            )
          )}
        </div>

        <div className="w-full border-b-2 border-gray-300" />

        <h4 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center font-jost">
          THE RECORD TIME JOURNEY
        </h4>

        <div className="flex flex-col lg:flex-row items-center gap-10">
          <img src="image7.webp" className="w-full max-w-md rounded-lg" />

          <div className="text-left space-y-3">
            <h2 className="text-blue-400 text-xl text-center md:text-left">
              1. Birth of Record TIME
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold font-jost text-center md:text-left">
              2014
            </h3>
            <p className="text-gray-400 font-display text-lg text-center md:text-left">
              The first version of Record TIME was released in 2014. Initially,
              it served as a prototype that we used to understand the needs and
              wants of our customers. We spoke to over 100+ Companies from
              different industries such as plumbing, concreting, earthworks, and
              construction to test our prototype.
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse lg:flex-row items-center gap-10">
          <div className="text-left space-y-3">
            <h2 className="text-blue-400 text-xl text-center md:text-left">
              2. Record TIME Re-Launched
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold font-jost text-center md:text-left ">
              2018
            </h3>
            <p className="text-gray-400 font-display text-lg">
              Record TIME re-launches with a key feature: The Modular Form /
              Docket capability. This key innovation allowed us to replicate any
              form into its digital equivalent. Further, armed with our market
              research, we released highly demanded features such as the Bundy
              clock and job scheduling system.
            </p>
          </div>

          <img src="image8.webp" className="w-full max-w-md rounded-lg" />
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-10">
          <img src="image9.webp" className="w-full max-w-md rounded-lg" />

          <div className="text-left space-y-3">
            <h2 className="text-blue-400 text-xl text-center md:text-left">
              3. Record TIME Today
            </h2>
            <h3 className="text-2xl sm:text-3xl font-bold font-jost text-center md:text-left">
              App used by thousands
            </h3>
            <p className="text-gray-400 font-display text-lg">
              Record TIME has now evolved into a fully-fledged digital docketing
              and project management system. Thousands of users in various
              industries use it every day. As well as it is constantly changing
              and the features that we build/release are features that customers
              want.
            </p>
          </div>
        </div>

        <div className="max-w-4xl space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold font-jost text-left">
            Powerful Additional Features
          </h3>

          <p className="text-gray-400 font-display text-lg text-left">
            With an extensive range of additional features, including digital
            docketing, pre start checklist, job scheduling, field staff real
            time tracking, custom invoice book, jobsite management, proof of
            work completion, and remote approval, Record TIME has now emerged as
            the preferred management software option for business processes
            across various sectors.
          </p>

          <a
            href="#"
            className="inline-block text-blue-500 underline hover:text-black text-lg font-display"
          >
            Know More
          </a>
        </div>
      </div>
    </div>
  );
}
