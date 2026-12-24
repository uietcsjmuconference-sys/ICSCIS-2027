import React from "react";
// import video from "../../assets/videocsjmu.mp4"; // Adjust the path as necessary
import video from "../../assets/UIETVideo.mp4";
import uietimage from "../../assets/uietimage.jpg"; // Adjust the path as necessary
const VideoHomepage = () => {
  return (
    <div className="bg-white text-center text-black border-b shadow-sm rounded-lg">
      <div className="relative w-full h-screen overflow-hidden text-white">
        {/* Background Video */}
        <video
          className="absolute w-full h-full overflow-hidden object-cover"
          src={video}
          controls={false}
          autoPlay
          muted
          loop
        />

        {/* Overlay Text */}
        <div className="video-homepage__overlay absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
          <div className="video-homepage__text py-3">
            <h1 className="text-4xl md:text-5xl font-bold mb-2 text-primary">
              2<sup>nd</sup> International Conference on Sustainable Computing and Intelligent Systems (ICSCIS 2027)
            </h1>

            {/* <p className="text-xl font-medium text-primary">
            Conference Date: 20
            <sup className="text-primary">
              th
            </sup>{" "}
            - 21
            <sup className="text-primary">
              st
            </sup>{" "}
            April, 2026
          </p> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoHomepage;
