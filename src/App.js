import React, { useState } from "react";
import FaceDetectionCam from "./FaceDetectionCam ";

function App() {
  const [callActive, setCallActive] = useState(true);

  const handleCallEnd = () => {
    setCallActive(false);
    alert("❌ Call has been ended due to no face detected for 15 seconds!");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Video Call App</h2>
      {callActive ? (
        <FaceDetectionCam onCallEnd={handleCallEnd} />
      ) : (
        <h3 style={{ color: "red" }}>Call Ended</h3>
      )}
    </div>
  );
}

export default App;



// import React from "react";
// import FaceDetectionCam from "./FaceDetectionCam ";

// function App() {
//   return (
//     <div>
//       <h2>Webcam Face Detection</h2>
//       <FaceDetectionCam />
//     </div>
//   );
// }

// export default App;
