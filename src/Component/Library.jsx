import React, { useState } from "react";

const Library = ({ data, del }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="h-full w-full   overflow-y-auto grid lg:grid-cols-3 grid-cols-1 gap-4 relative px-4  lg:px-20 py-10">
      {data.length === 0 && <p>No tasks yet</p>}

      {data.map((item, index) => (
        <div
          key={index}
          className="p-3  rounded-lg shadow   border  flex flex-col self-start gap-2"
        >
          <div className="flex justify-between items-center text-2xl">
            <h1 className="font-bold">{item.title}</h1>

            <div className="flex gap-2">
              <button onClick={() => del(index)} className="text-red-600">
                <i className="ri-delete-bin-line"></i>
              </button>

              <button
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
              >
                <i className="ri-arrow-down-s-line"></i>
              </button>
            </div>
          </div>

            {activeIndex === index && (
              <div className=" p-2  rounded border  border-black text-black ">
                <p>{item.textbox}</p>
              </div>
            )}
        </div>
      ))}
    </div>
  );
};

export default Library;
