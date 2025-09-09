import { useCallback, useEffect, useState, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8); 
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [charAllowed, setcharAllowed] = useState(false);
  const [Password, setpassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+";

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setpassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(Password);
  }, [Password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed]);

  return (
    <div className="h-screen w-full flex justify-center items-center bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500">
      <div className="w-full max-w-lg bg-white/20 backdrop-blur-md shadow-2xl rounded-2xl p-8 text-white">
        <h1 className="text-center text-3xl font-bold mb-6 tracking-wide drop-shadow-lg">
          🔑 Password Generator
        </h1>

        {/* Password + Copy */}
        <div className="flex mb-6">
          <input
            type="text"
            value={Password}
            className="w-full px-4 py-2 rounded-l-lg text-black outline-none"
            placeholder="Generated password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 px-4 py-2 rounded-r-lg font-semibold"
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          {/* Length */}
          <div>
            <label className="block font-medium mb-1">Password Length: {length}</label>
            <input
              type="range"
              min={6}
              max={30}
              value={length}
              className="w-full cursor-pointer accent-pink-500"
              onChange={(e) => setLength(e.target.value)}
            />
          </div>

          {/* Number Checkbox */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setnumberAllowed((prev) => !prev)}
              className="w-5 h-5 accent-indigo-500"
            />
            <label className="font-medium">Include Numbers</label>
          </div>

          {/* Character Checkbox */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setcharAllowed((prev) => !prev)}
              className="w-5 h-5 accent-indigo-500"
            />
            <label className="font-medium">Include Special Characters</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
