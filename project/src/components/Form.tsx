import { useState } from "react";

const Form = () => {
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
    <div>
      <div className=" flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 text-center w-full overflow-hidden bg-blue-950">
        <img
          src="image5.webp"
          alt=""
          className=" w-full max-w-xs  left-70 absolute "
        />
        <h2 className="text-4xl sm:text-5xl md:text-3xl font-bold text-white  text-right ml-70 ">
          Try Record TIME's Digital Forms and Dockets Today!
        </h2>
        <h5 className="text-3xl sm:text-5xl md:text-2xl font-bold text-gray-400 text-left ml-70">
          Enter your email below and we will contact you for a demo
        </h5>
        <div className="bg-white rounded-md items-center  px-4 py-2">
          <input
            type="text"
            className="text-black w-100% "
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            onClick={handleClick}
            className="bg-blue-400 cursor-pointer px-4 shadow-lg
  py-2 text-white"
          >
            Get A Demo Now
          </button>
        </div>
      </div>
      <div className=" flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 text-center w-full overflow-hidden bg-gray-100">
        <h3 className="text-4xl sm:text-5xl md:text-3xl font-bold text-gray-400  text-right ml-70 ">
          COMPLETE DOCKETING STORIES
        </h3>
        <h4 className="text-2xl sm:text-5xl md:text-3xl font-bold text-black  text-right ml-70 ">
          Success Stories
        </h4>

        <div className="flex flex-wrap justify-center gap-8 grid-cols-1">
          <div className="max-w-[340px] border-neutral-50 shadow-lg rounded px-8 py-12 text-left text-gray-400 italic  cursor-pointer hover:scale-103">
            <p>
              "Now that safety on work sites (particularly in construction), is
              such a big issue for employers to be aware of, my employees can
              also customize the dockets to become a Job Safety Assessment
              (JSA), that can be filled out before working on site. This covers
              both employers and employees in case of a safety breach, and
              again, it is all accessible on the back end. The JSA can be sent
              to both the supervisor and the client."
            </p>
          </div>
          <div className="max-w-[340px] border-neutral-50 shadow-lg rounded px-8 py-12 text-left text-gray-400 italic  cursor-pointer hover:scale-103">
            <p>
              "Record TIME has transformed my engineering business. Our
              engineers now use Record TIME to produce engineering inspection
              and certification reports, with the report including photos of the
              inspected item and our signature. Best of all, I can edit the
              photo (or a photo of an engineering plan) to mark up inspected
              parts or indicate modifications required prior to certification.
              The inspection dockets can also double as proof of work, so when
              it comes to the end of the month, I have a verified docket to
              include on my invoice to the client."
            </p>
          </div>
          <div className="max-w-[340px] border-neutral-50 shadow-lg rounded px-8 py-12 text-left text-gray-400 italic  cursor-pointer hover:scale-103">
            <p>
              "Record TIME has streamlined our safety processes on site. It is
              the tool for our workers to use when completing Site Inductions,
              Toolbox Talks, Incident reports and ITPs on site. The biggest
              advantage is the instant notification of what has happened on site
              and the ability for anyone to undertake our Site Inductions etc
              via a simple scan of the QR code. Customer Support at Record TIME
              is impeccable, with very responsive and helpful advice on how to
              make the App. Work for your business."
            </p>
          </div>
        </div>
      </div>
      <div className=" flex flex-col items-center gap-6 py-5 px-4 sm:px-12 lg:px-24 text-center w-full overflow-hidden bg-blue-950">
        <h3 className="text-4xl sm:text-5xl md:text-3xl font-bold text-gray-400  text-right ml-10 ">
          CHECK OUT OUR MOBILE APPS
        </h3>
        <h4 className="text-2xl sm:text-5xl md:text-3xl font-bold text-white  text-right ml-10 ">
          Download the Record TIME App Today:
        </h4>
        <div className="flex-col">
          <a
            href=""
            className="text-sm max-sm:hidden flex items-center gap-2 bg-transparent text-white px-6 py-5 rounded-1xl  cursor-pointer hover:scale-103 font-bold border-white shadow-lg hover:bg-blue-400"
          >
            <img src="apple.svg" alt="" className=" h-12 w-auto" />
            Download on the
            <br />
            App Store
          </a>
          <a
            href=""
            className="text-sm max-sm:hidden flex items-center gap-2 bg-transparent text-white px-6 py-5 rounded-1xl  cursor-pointer hover:scale-103 font-bold border-white shadow-lg hover:bg-blue-400"
          >
            <img src="google.png" alt="" className=" h-12 w-auto" />
            Get it on
            <br />
            PlayStore
          </a>
        </div>
        <img src="image 6.webp" alt="" className="w-full max-w-3xl" />
      </div>
    </div>
  );
};

export default Form;
