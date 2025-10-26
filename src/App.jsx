import axios from "axios";
import React, { useEffect, useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  useEffect(
    function () {
      getData();
    },
    [index]
  );

  const getData = async () => {
    const respone = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`
    );
    setUserData(respone.data);
  };
  let printUserData = (
    <div className="flex h-full w-full justify-center items-center">
      {" "}
      <h3 className="text-white mr-3"> LOADING </h3>{" "}
      <div className="loader"></div>{" "}
    </div>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <a href={elem.url} target="_blank">
            <div className="h-60 w-60 bg-white rounded-xl overflow-hidden">
              <img
                className="h-full w-full object-cover"
                src={elem.download_url}
                alt=""
              />
            </div>
            <h2> {elem.author}</h2>
          </a>
        </div>
      );
    });
  }
  return (
    <div className="bg-black h-screen text-white p-4">
      <div className="flex flex-wrap content-start gap-4 h-[90%] w-full ">
        {printUserData}
      </div>
      <div className="flex justify-center gap-6 items-center p-4">
        <button
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
              setUserData([]);
            } else {
              setIndex(index);
            }
          }}
          className="bg-amber-400 text-black rounded px-4 py-2 font-semibold cursor-pointer active:scale-95"
        >
          Prev
        </button>
        <div className="flex justify-center items-center gap-3 ">
          {[1, 2, 3, 4].map((num, idx) => {
            return (
              <h1
                key={idx}
                className={` border h-10 w-10 flex  justify-center items-center  ${
                  index === num
                    ? "border-amber-400 text-amber-400"
                    : "border-gray-500 text-white"
                }`}
              >
                {" "}
                {num}{" "}
              </h1>
            );
          })}
        </div>
        <button
          onClick={() => {
            if (index >= 4) {
              setIndex(index);
            } else {
              setIndex(index + 1);
              setUserData([]);
            }
          }}
          className="bg-amber-400 text-black rounded px-4 py-2 font-semibold cursor-pointer active:scale-95"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
