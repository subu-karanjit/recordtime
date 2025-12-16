const Popup = () => {
  return (
    <div className="flex-end fixed right-4 ">
      <button className="bg-indigo-500 rounded-full ">
        <img src="message.svg" alt="" className=" h-12 w-auto" />
      </button>
      <div className="fixed inset-0 bg-black backdrop-opacity-30 backdrop-blur-sm">
        <h1>Please fill the form so that we can contact you</h1>
        <form>
          <input type="text" placeholder="Name " />
          <input type="text" placeholder="Email " />
          <input type="text" placeholder="Message " />
        </form>
      </div>
    </div>
  );
};

export default Popup;
