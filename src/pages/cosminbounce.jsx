import { useEffect, useRef, useState } from "react";
import ball from "../assets/ball.jpg";

const FRAME_MS = 1000 / 60; // speed is in pixels per 60fps frame
const clampSize = (size) => Math.min(500, Math.max(50, size)); // same limits as the sliders
const initialSize = () => clampSize(Math.min(window.innerWidth, window.innerHeight) / 3);

function CosminBounce() {
  const [pos, setPos] = useState(() => ({ x: window.innerWidth / 2, y: window.innerHeight / 2 }));
  const [speed, setSpeed] = useState(3);
  const [width, setWidth] = useState(initialSize);
  const [height, setHeight] = useState(initialSize);

  const ballRef = useRef({ ...pos, dirX: 1, dirY: 1 });
  const settings = useRef({ speed, width, height });

  useEffect(() => {
    settings.current = { speed, width, height };
  }, [speed, width, height]);

  useEffect(() => {
    let frameId;
    let lastTime = null;

    const animate = (time) => {
      const ball = ballRef.current;
      const { speed, width, height } = settings.current;
      // Use elapsed time so the speed is the same on every monitor; the cap avoids a jump after a paused tab
      const elapsed = lastTime === null ? 0 : Math.min(time - lastTime, 50);
      lastTime = time;
      const step = speed * elapsed / FRAME_MS;

      const minY = window.innerHeight * 0.07; // below the top bar
      const maxX = Math.max(0, window.innerWidth - width);
      const maxY = Math.max(minY, window.innerHeight - height);

      ball.x += ball.dirX * step;
      ball.y += ball.dirY * step;

      // coliziune orizont
      if (ball.x <= 0) {
        ball.x = 0;
        ball.dirX = 1;
      } else if (ball.x >= maxX) {
        ball.x = maxX;
        ball.dirX = -1;
      }

      // coliziune verticală
      if (ball.y <= minY) {
        ball.y = minY;
        ball.dirY = 1;
      } else if (ball.y >= maxY) {
        ball.y = maxY;
        ball.dirY = -1;
      }

      setPos({ x: ball.x, y: ball.y });
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div className="w-full bg-transparent select-none z-0" style={
      { height: '93vh' }
    }>
      <img
        src={ball}
        alt=""
        style={{
          position: "absolute",
          left: pos.x,
          top: pos.y,
          width,
          height,
          borderRadius: "8px",
          zIndex: 1
        }}
        className="rounded-md"
      />
      {/* Cosmin Settings */}
      <div style={{
        top: '7vh',
      }} className="absolute z-10 right-2 flex flex-col">
        <div>
          <div className="text-red-500 font-semibold text-right" >Speed: {speed}</div>
          <input className="opacity-70 outline-0 hover:opacity-100" type="range" value={speed} onChange={(e) => { setSpeed(Number(e.target.value)) }} min='1' max='1000'></input>
        </div>
        <div>
          <div className="text-red-500 font-semibold text-right" >Width: {Math.floor(width)}</div>
          <input className="opacity-70 outline-0 hover:opacity-100" type="range" value={Math.floor(width)} onChange={(e) => { setWidth(Number(e.target.value)) }} min='50' max='500'></input>
        </div>
        <div>
          <div className="text-red-500 font-semibold text-right" >Height: {Math.floor(height)}</div>
          <input className="opacity-70 outline-0 hover:opacity-100" type="range" value={Math.floor(height)} onChange={(e) => { setHeight(Number(e.target.value)) }} min='50' max='500'></input>
        </div>
      </div>
    </div>
  );
}

export default CosminBounce;
