import React, { useEffect, useState } from "react";
import axios from 'axios'

const Section2 = () => {

    const [data, setData] = useState([])

    async function getData(){
        const {data} = await axios.get('https://whoa.onrender.com/whoas/random?results=12')

        setData(data)
    }

  useEffect(function () {
    getData();
  }, []);

  return (
    <div className="flex flex-col gap-5 my-10 mx-2">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">You Might Like</h1>
        <div className="bg-[#2C2638] md:px-3 md:py-2 px-2 py-2 text-md font-bold rounded ">
          See All
        </div>
      </div>

      <div className="flex flex-wrap gap-5 sm:justify-center">
        {
            data.map(function(elem,idx){

                return <div key={idx} className="flex flex-col flex-wrap gap-3 w-full md:w-1/5 sm:w-1/4 bg-[#191526] pb-2 rounded-xl overflow-hidden hover:scale-105  transition-all duration-150 ease">
          <img
            className="w-full object-cover object-center"
            src={elem.poster}
            alt=""
          />

          <div className="px-2 flex items-center justify-center">
            <h1 className="text-md">{elem.movie}</h1>
          </div>
       
        </div>
        })
        }

        <div className="px-4 py-2 bg-[#191526] rounded text-md font-semibold mt-3 hover:scale-105 transition-all duration-150 ease">Load More...</div>
      </div>
    </div>
  );
};

export default Section2;

