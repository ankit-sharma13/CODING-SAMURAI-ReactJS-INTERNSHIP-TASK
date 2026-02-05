import React from "react";

const Contactfrm = () => {
  return (
    <div
      name="Contact"
      className="max-w-screen-2xl container mx-auto px-4 py-10 md:px-20"
    >
      <h1 className="font-bold text-3xl mb-4">Contact Us</h1>
      <p className="font-semibold">
        Please fil out the form below to contact me{" "}
      </p>
      <div className="flex flex-col items-center justify-center mt-5">
        <form action="" className="bg-gray-300 w-96 px-8 py-5 rounded-sm">
          <h1 className="text-xl font-semibold mb-3">Send Your Message</h1>
          <div className="flex flex-col">
            <label className="block font-semibold text-gray-900">
              Full Name{" "}
            </label>
            <input
              className="border shadow appearance-none rounded-lg py-2 px-3 text-gray-700 leading-tight focus:outline "
              id="name"
              type="text"
              placeholder="Enter your fullname"
            />
            {/* email input */}
            <label className="block font-semibold text-gray-900">
              Email Address{" "}
            </label>
            <input
              className="border shadow appearance-none rounded-lg py-2 px-3 text-gray-700 leading-tight focus:outline "
              id="email"
              type="text"
              placeholder="Enter your email address"
            />

            {/* message */}
            <label className="block text-gray-900 font-semibold">
              Email Message{" "}
            </label>
            <textarea
              className="border shadow appearance-none rounded-lg py-2 px-3 text-gray-700 leading-tight focus:outline "
              name="msg"
              id="message"
              placeholder="Enter your message"
            />
            <button className="bg-black text-white px-3 py-2 font-semibold mt-4 rounded-xl">
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contactfrm;
