// // src/components/IntroVideo.js
// import React from 'react';

// const IntroSlider = () => {
//   return (
//     <video
//       src='/assets/Video/Introduction.mp4'
//       autoPlay
//       loop
//       muted
//       style={{ width: '100%', height: 'auto' }}
//     />
//   );
// };


// export default IntroSlider

import React from 'react';

const IntroSlider = () => {
  return (
    <div className="relative w-full h-auto">
      {/* Video element */}
      <video
        src='/assets/Video/Introduction.mp4'
        autoPlay
        loop
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover', // Ensure the video fills the container
        }}
      />

      {/* Overlay text */}
      <div
        className="absolute left-0 top-0 w-1.005/3 h-full bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center"
        style={{ color: 'white', padding: '0 20px' }}
      >
        <div className="text-left">
          <h2 className="text-4xl font-bold mb-4">Welcome to EbaTech</h2>
          <p className="text-lg">We provide cutting-edge app and software solutions tailored to your business needs.</p>
        </div>
      </div>
    </div>
  );
};

export default IntroSlider;

