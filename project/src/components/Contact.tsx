import { useState, type ChangeEvent, type FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
  password: string;
  message: string;
}

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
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
    if (!formData.password) newErrors.password = "Password is required";
    if (!formData.message) newErrors.message = "Message is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("Form Submitted", formData);
  };

  return (
    <div>
      <div className="flex flex-wrap justify-center py-15 items-center bg-gray-200 container">
        <form
          className="flex flex-col w-md gap-2 bg-white shadow-lg p-8 border-white rounded"
          onSubmit={handleSubmit}
        >
          <h1 className="text-2xl font-medium">Contact Form</h1>

          {/* Name */}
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
          {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}

          {/* Email */}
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

          {/* Password */}
          <label htmlFor="password" className="text-gray-700 font-medium">
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            className="border rounded-md"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && (
            <p className="text-red-600 text-sm">{errors.password}</p>
          )}

          {/* Message */}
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
      <div className="container flex flex-col items-center gap-8 py-12 px-4 sm:px-12 lg:px-24 text-center w-full overflow-hidden bg-blue-950">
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

export default Contact;
