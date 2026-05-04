import { useState } from "react";
import { ArrowLeft, Eye, Type, Volume2, Hand, Zap } from "lucide-react";
import { Switch } from "@radix-ui/react-switch";
import { useNavigate } from "react-router";

export function Accessibility() {
  const navigate = useNavigate();

  const [highContrast, setHighContrast] = useState(false);
  const [colorBlindMode, setColorBlindMode] = useState("none");
  const [fontSize, setFontSize] = useState(16);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [voiceSpeed, setVoiceSpeed] = useState(1.0);
  const [gestureSensitivity, setGestureSensitivity] = useState(50);

  const colorBlindModes = [
    { id: "none", name: "Normal", desc: "Default colors" },
    { id: "protanopia", name: "Protanopia", desc: "Red-blind" },
    { id: "deuteranopia", name: "Deuteranopia", desc: "Green-blind" },
    { id: "tritanopia", name: "Tritanopia", desc: "Blue-blind" },
    { id: "monochrome", name: "Monochrome", desc: "Grayscale" },
  ];

  const fontSizes = [
    { value: 14, label: "Small" },
    { value: 16, label: "Medium" },
    { value: 18, label: "Large" },
    { value: 20, label: "Extra Large" },
  ];

  return (
    <div className="min-h-full bg-transparent text-white px-5 pt-8 pb-6">
      {/* Header */}
      <button
        onClick={() => navigate("/profile")}
        className="mb-6 flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="mb-8">
        <div className="inline-block p-5 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl mb-4 backdrop-blur-sm border border-blue-500/30">
          <Eye size={32} strokeWidth={2} />
        </div>
        <h1 className="text-2xl font-semibold mb-1">Accessibility</h1>
        <p className="text-sm text-gray-400">Customize your experience</p>
      </div>

      {/* Preview Card */}
      <div className="mb-6">
        <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">Live Preview</p>
        <div
          className={`bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-6 relative overflow-hidden transition-all ${
            highContrast ? "border-4 border-white shadow-2xl" : ""
          } ${
            colorBlindMode === "monochrome" ? "grayscale" : ""
          }`}
          style={{
            filter: colorBlindMode === "protanopia" ? "url(#protanopia)" :
                   colorBlindMode === "deuteranopia" ? "url(#deuteranopia)" :
                   colorBlindMode === "tritanopia" ? "url(#tritanopia)" : "none"
          }}
        >
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative z-10">
            <h3
              className="font-semibold mb-2"
              style={{ fontSize: `${fontSize}px` }}
            >
              Sample Workout Card
            </h3>
            <p
              className="text-sm opacity-90"
              style={{ fontSize: `${fontSize - 2}px` }}
            >
              This is how text will appear
            </p>
          </div>
        </div>
      </div>

      {/* Visual Settings */}
      <div className="mb-6">
        <h2 className="text-lg font-medium mb-3 text-gray-300">Visual Settings</h2>

        {/* High Contrast Toggle */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50 mb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-sm font-medium mb-1">High Contrast Mode</h3>
              <p className="text-xs text-gray-400">Increase visibility with stronger borders and colors</p>
            </div>
            <Switch
              checked={highContrast}
              onCheckedChange={setHighContrast}
              className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out ${
                highContrast ? "bg-gradient-to-r from-blue-500 to-purple-600" : "bg-gray-700"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out mt-0.5 ${
                  highContrast ? "translate-x-5.5 ml-0.5" : "translate-x-0.5"
                }`}
              />
            </Switch>
          </div>
        </div>

        {/* Color Blind Mode Selector */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50 mb-3">
          <h3 className="text-sm font-medium mb-3">Color Blind Mode</h3>
          <div className="space-y-2">
            {colorBlindModes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setColorBlindMode(mode.id)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all ${
                  colorBlindMode === mode.id
                    ? "bg-gradient-to-br from-blue-500 to-purple-600 text-white"
                    : "bg-gray-800/50 hover:bg-gray-800 text-gray-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{mode.name}</div>
                    <div className="text-xs opacity-75">{mode.desc}</div>
                  </div>
                  {colorBlindMode === mode.id && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Font Size Slider */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium">Font Size</h3>
            <span className="text-xs text-gray-400">{fontSize}px</span>
          </div>
          <input
            type="range"
            min="14"
            max="20"
            step="2"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between mt-2">
            {fontSizes.map((size) => (
              <button
                key={size.value}
                onClick={() => setFontSize(size.value)}
                className={`text-xs px-2 py-1 rounded-lg transition-colors ${
                  fontSize === size.value
                    ? "bg-blue-500/20 text-blue-400"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {size.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Motion & Animation */}
      <div className="mb-6">
        <h2 className="text-lg font-medium mb-3 text-gray-300">Motion & Animation</h2>

        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Zap size={16} className="text-yellow-400" />
                <h3 className="text-sm font-medium">Reduce Motion</h3>
              </div>
              <p className="text-xs text-gray-400">Minimize animations and transitions</p>
            </div>
            <Switch
              checked={reduceMotion}
              onCheckedChange={setReduceMotion}
              className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out ${
                reduceMotion ? "bg-gradient-to-r from-yellow-500 to-orange-600" : "bg-gray-700"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out mt-0.5 ${
                  reduceMotion ? "translate-x-5.5 ml-0.5" : "translate-x-0.5"
                }`}
              />
            </Switch>
          </div>
        </div>
      </div>

      {/* Voice & Gesture Controls */}
      <div className="mb-6">
        <h2 className="text-lg font-medium mb-3 text-gray-300">Interaction Settings</h2>

        {/* Voice Speed */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50 mb-3">
          <div className="flex items-center gap-2 mb-3">
            <Volume2 size={16} className="text-green-400" />
            <h3 className="text-sm font-medium">Voice Response Speed</h3>
            <span className="text-xs text-gray-400 ml-auto">{voiceSpeed}x</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={voiceSpeed}
            onChange={(e) => setVoiceSpeed(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer accent-green-500"
          />
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>Slow</span>
            <span>Normal</span>
            <span>Fast</span>
          </div>
        </div>

        {/* Gesture Sensitivity */}
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50">
          <div className="flex items-center gap-2 mb-3">
            <Hand size={16} className="text-purple-400" />
            <h3 className="text-sm font-medium">Gesture Sensitivity</h3>
            <span className="text-xs text-gray-400 ml-auto">{gestureSensitivity}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            step="10"
            value={gestureSensitivity}
            onChange={(e) => setGestureSensitivity(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-full appearance-none cursor-pointer accent-purple-500"
          />
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>Less Sensitive</span>
            <span>More Sensitive</span>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button className="w-full bg-gradient-to-br from-blue-500 to-purple-600 text-white py-4 rounded-2xl font-medium hover:scale-[1.02] active:scale-98 transition-transform shadow-xl shadow-blue-500/20">
        Save Settings
      </button>

      {/* SVG Filters for Color Blind Modes */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id="protanopia">
            <feColorMatrix type="matrix" values="0.567, 0.433, 0,     0, 0
                                                   0.558, 0.442, 0,     0, 0
                                                   0,     0.242, 0.758, 0, 0
                                                   0,     0,     0,     1, 0"/>
          </filter>
          <filter id="deuteranopia">
            <feColorMatrix type="matrix" values="0.625, 0.375, 0,   0, 0
                                                   0.7,   0.3,   0,   0, 0
                                                   0,     0.3,   0.7, 0, 0
                                                   0,     0,     0,   1, 0"/>
          </filter>
          <filter id="tritanopia">
            <feColorMatrix type="matrix" values="0.95, 0.05,  0,     0, 0
                                                   0,    0.433, 0.567, 0, 0
                                                   0,    0.475, 0.525, 0, 0
                                                   0,    0,     0,     1, 0"/>
          </filter>
        </defs>
      </svg>
    </div>
  );
}
