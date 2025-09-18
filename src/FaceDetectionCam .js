import React, { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import { FaceDetection } from "@mediapipe/face_detection";
import { Camera } from "@mediapipe/camera_utils";

const FaceDetectionCam = ({ onCallEnd }) => {
  const webcamRef = useRef(null);
  const cameraRef = useRef(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [countdown, setCountdown] = useState(null);
  const countdownRef = useRef(null);

  // ✅ Helper to stop camera properly
  const stopCamera = () => {
    if (cameraRef.current) {
      cameraRef.current.stop();
    }
    if (webcamRef.current && webcamRef.current.video) {
      const stream = webcamRef.current.video.srcObject;
      if (stream) {
        stream.getTracks().forEach((track) => track.stop()); // ✅ stops webcam LED
        webcamRef.current.video.srcObject = null;
      }
    }
  };

  useEffect(() => {
    const faceDetection = new FaceDetection({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/face_detection/${file}`,
    });

    faceDetection.setOptions({
      model: "short",
      minDetectionConfidence: 0.5,
    });

    faceDetection.onResults((results) => {
      if (!results.detections || results.detections.length === 0) {
        if (!countdownRef.current) {
          let timeLeft = 15;
          setCountdown(timeLeft);
          setErrorMessage(
            `⚠️ Face not visible! Call will end in ${timeLeft} seconds...`
          );

          countdownRef.current = setInterval(() => {
            timeLeft -= 1;
            setCountdown(timeLeft);
            setErrorMessage(
              `⚠️ Face not visible! Call will end in ${timeLeft} seconds...`
            );

            if (timeLeft <= 0) {
              clearInterval(countdownRef.current);
              countdownRef.current = null;
              setCountdown(0);
              setErrorMessage(
                "⚠️ Face not visible! Call will end in 0 seconds..."
              );

              stopCamera(); // ✅ Stop camera before ending call
              onCallEnd();
            }
          }, 1000);
        }
      } else {
        if (countdownRef.current) {
          clearInterval(countdownRef.current);
          countdownRef.current = null;
          setCountdown(null);
        }
        setErrorMessage("");
      }
    });

    if (webcamRef.current && webcamRef.current.video) {
      cameraRef.current = new Camera(webcamRef.current.video, {
        onFrame: async () => {
          await faceDetection.send({ image: webcamRef.current.video });
        },
        width: 640,
        height: 480,
      });
      cameraRef.current.start();
    }

    // ✅ Cleanup on unmount
    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
      stopCamera();
    };
  }, [onCallEnd]);

  return (
    <div style={{ textAlign: "center" }}>
      <Webcam
        ref={webcamRef}
        audio={false}
        style={{ width: 640, height: 480, border: "2px solid black" }}
      />
      {errorMessage && (
        <p style={{ color: "red", fontWeight: "bold", marginTop: "10px" }}>
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default FaceDetectionCam;

















// import React, { useEffect, useRef, useState } from "react";
// import Webcam from "react-webcam";
// import { FaceDetection } from "@mediapipe/face_detection";
// import { Camera } from "@mediapipe/camera_utils";

// const FaceDetectionCam = ({ onCallEnd }) => {
//   const webcamRef = useRef(null);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [countdown, setCountdown] = useState(null);
//   const countdownRef = useRef(null);

//   useEffect(() => {
//     const faceDetection = new FaceDetection({
//       locateFile: (file) =>
//         `https://cdn.jsdelivr.net/npm/@mediapipe/face_detection/${file}`,
//     });

//     faceDetection.setOptions({
//       model: "short",
//       minDetectionConfidence: 0.5,
//     });

//     faceDetection.onResults((results) => {
//       if (!results.detections || results.detections.length === 0) {
//         // No face detected → start countdown if not already running
//         if (!countdownRef.current) {
//           let timeLeft = 15;
//           setCountdown(timeLeft);
//           setErrorMessage(
//             `⚠️ Face not visible! Call will end in ${timeLeft} seconds...`
//           );

//           countdownRef.current = setInterval(() => {
//             timeLeft -= 1;
//             setCountdown(timeLeft);
//             setErrorMessage(
//               `⚠️ Face not visible! Call will end in ${timeLeft} seconds...`
//             );

//             if (timeLeft <= 0) {
//               clearInterval(countdownRef.current);
//               countdownRef.current = null;
//               setCountdown(0); // ✅ Show 0 before ending call
//               setErrorMessage("⚠️ Face not visible! Call will end in 0 seconds...");
//               onCallEnd(); // End call callback
//             }
//           }, 1000);
//         }
//       } else {
//         // Face detected → cancel countdown if running
//         if (countdownRef.current) {
//           clearInterval(countdownRef.current);
//           countdownRef.current = null;
//           setCountdown(null);
//         }
//         setErrorMessage("");
//       }
//     });

//     if (webcamRef.current && webcamRef.current.video) {
//       const camera = new Camera(webcamRef.current.video, {
//         onFrame: async () => {
//           await faceDetection.send({ image: webcamRef.current.video });
//         },
//         width: 640,
//         height: 480,
//       });
//       camera.start();
//     }
//   }, [onCallEnd]);

//   return (
//     <div style={{ textAlign: "center" }}>
//       <Webcam
//         ref={webcamRef}
//         audio={false}
//         style={{ width: 640, height: 480, border: "2px solid black" }}
//       />
//       {errorMessage && (
//         <p style={{ color: "red", fontWeight: "bold", marginTop: "10px" }}>
//           {errorMessage}
//         </p>
//       )}
//     </div>
//   );
// };

// export default FaceDetectionCam;

