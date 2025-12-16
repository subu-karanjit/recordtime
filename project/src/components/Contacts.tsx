import { useState, type ChangeEvent, type FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
  contact: number;
  message: string;
}

interface FormData {
  name: string;
  email: string;
  contact: number;
  message: string;
}

const Contacts = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    contact: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {}
  );

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error as user types
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.contact) newErrors.contact = "Contact is required";
    if (!formData.message) newErrors.message = "Message is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("Form Submitted", formData);
  };

  return (
    <div className="container flex flex-col items-center gap-6 py-5 px-4 sm:px-12 lg:px-5 text-center w-full overflow-hidden ">
      <div className="flex flex-col md:flex-row items-center gap-10 py-20 px-4 w-full ">
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-black font-jost leading-tight text-left">
            Got a Question?
            <span className="text-blue-400">Contact Us</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 font-medium leading-relaxed text-left">
            Call us on between 9am - 5pm weekdays to get FREE support.
            Alternatively, view our FAQ's for already answered questions.
          </p>
          <form
            className="flex flex-col w-md gap-2 bg-white shadow-lg p-8 border-white rounded"
            onSubmit={handleSubmit}
          >
            <label htmlFor="name" className="text-gray-700 font-medium">
              Name
            </label>

            <input
              type="text"
              name="name"
              id="name"
              className="border rounded-md"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && (
              <p className="text-red-600 text-sm">{errors.name}</p>
            )}

            <label htmlFor="email" className="text-gray-700 font-medium">
              Email
            </label>
            <input
              type="text"
              name="email"
              id="email"
              className="border rounded-md"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <p className="text-red-600 text-sm">{errors.email}</p>
            )}
            <label htmlFor="email" className="text-gray-700 font-medium">
              Contact
            </label>
            <input
              type="text"
              name="contact"
              id="contact"
              className="border rounded-md"
              value={formData.contact}
              onChange={handleChange}
            />
            {errors.contact && (
              <p className="text-red-600 text-sm">{errors.contact}</p>
            )}

            <label htmlFor="message" className="text-gray-700 font-medium">
              Message
            </label>
            <textarea
              name="message"
              id="message"
              className="border rounded-md"
              value={formData.message}
              onChange={handleChange}
            ></textarea>
            {errors.message && (
              <p className="text-red-600 text-sm">{errors.message}</p>
            )}
            <button
              type="submit"
              className="bg-indigo-700 px-2 py-4 rounded-md text-white border-indigo-700"
            >
              Submit
            </button>
          </form>
        </div>
        <div className="md:w-1/2 relative overflow-hidden flex justify-center">
          <img
            src="contact.png"
            alt="contact form"
            className="w-full max-w-4xl translateX(50%) md:ml-90 right-0 top-0 h-full object-cover rounded-xl md:translate-x-8 lg:translate-x-14"
          />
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
  );
};

export default Contacts;
