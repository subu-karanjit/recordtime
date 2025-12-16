export default function Check() {
  return (
    <div className=" container flex flex-col items-center gap-8 py-12 px-4 sm:px-12 lg:px-24 text-center w-full overflow-hidden bg-blue-950">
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
  );
}
