import React, { useState } from "react";

const Create = ({ goBack, sendData }) => {
  const [title, setTitle] = useState("");
  const [textbox, setTextbox] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() || !textbox.trim()) return;

    const add = { title, textbox };
    sendData(add);

    setTitle("");
    setTextbox("");
    goBack();
  };

  return (
    <div className="animate-load relative h-full w-full rounded-3xl px-6 md:px-20 py-8 md:py-10 bg-black/40 z-40">
      <form
        onSubmit={submitHandler}
        className="flex flex-col gap-4 h-full"
      >
        <h1 className="text-3xl md:text-6xl font-bold text-white">
          CREATE TASK
        </h1>

        <input
          className="border-2 border-white bg-transparent text-white p-3 text-lg md:text-2xl outline-none"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border-2 border-white bg-transparent text-white p-3 h-40 md:h-[60%] outline-none"
          placeholder="Description"
          value={textbox}
          onChange={(e) => setTextbox(e.target.value)}
        />

        <button
          type="submit"
          className="relative z-50 bg-white text-black p-3 text-xl md:text-2xl 
                     w-full md:w-[30%]   active:scale-95 transition"
        >
          SUBMIT
        </button>
      </form>
    </div>
  );
};

export default Create;
