import { useState } from "react";
import { Lock, Download, Trash2, Shield, Eye, ChevronRight } from "lucide-react";
import { Switch } from "@radix-ui/react-switch";
import { useNavigate } from "react-router";

export function Profile() {
  const navigate = useNavigate();
  const [shareHealth, setShareHealth] = useState(true);
  const [research, setResearch] = useState(false);
  const [personalAds, setPersonalAds] = useState(false);
  const [voiceRecording, setVoiceRecording] = useState(true);

  const dataItems = [
    { label: "Daily Steps", value: "8,547 avg" },
    { label: "Heart Rate", value: "72 bpm" },
    { label: "Routes Saved", value: "24 routes" },
    { label: "Voice Commands", value: "156 saved" },
  ];

  return (
    <div className="min-h-full bg-transparent text-white px-5 pt-8 pb-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-block p-5 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-3xl mb-4 backdrop-blur-sm border border-green-500/30">
          <Shield size={32} strokeWidth={2} />
        </div>
        <h1 className="text-2xl font-semibold mb-1">Privacy</h1>
        <p className="text-sm text-gray-400">Full control over your data</p>
      </div>

      {/* Accessibility Link */}
      <button
        onClick={() => navigate("/accessibility")}
        className="w-full mb-6 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl p-4 border border-blue-500/30 hover:border-blue-500/50 transition-all flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-xl">
            <Eye size={20} strokeWidth={2} />
          </div>
          <div className="text-left">
            <div className="text-sm font-medium">Accessibility Settings</div>
            <div className="text-xs text-gray-400">Visual & interaction options</div>
          </div>
        </div>
        <ChevronRight size={20} className="text-gray-400" />
      </button>

      {/* Trust Indicator */}
      <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-2xl p-4 mb-6 border border-green-500/30 flex items-center gap-3">
        <Lock size={20} strokeWidth={2} className="text-green-400 flex-shrink-0" />
        <p className="text-sm">Your data is encrypted and never sold</p>
      </div>

      {/* Data Summary */}
      <div className="mb-6">
        <h2 className="text-lg font-medium mb-3 text-gray-300">My Data</h2>
        <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-5 border border-gray-700/50 space-y-3">
          {dataItems.map((item, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-700/50 last:border-0 last:pb-0">
              <span className="text-sm text-gray-400">{item.label}</span>
              <span className="text-sm font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Privacy Settings */}
      <div className="mb-6">
        <h2 className="text-lg font-medium mb-3 text-gray-300">Privacy Settings</h2>
        <div className="space-y-3">
          <PrivacyToggle
            label="Share with Health Apps"
            description="Sync with Apple Health or Google Fit"
            checked={shareHealth}
            onCheckedChange={setShareHealth}
          />
          <PrivacyToggle
            label="Research & Development"
            description="Help improve FitBuddy with anonymous data"
            checked={research}
            onCheckedChange={setResearch}
          />
          <PrivacyToggle
            label="Personalized Ads"
            description="Show ads based on your activity"
            checked={personalAds}
            onCheckedChange={setPersonalAds}
          />
          <PrivacyToggle
            label="Voice Recording"
            description="Save voice commands to improve accuracy"
            checked={voiceRecording}
            onCheckedChange={setVoiceRecording}
          />
        </div>
      </div>

      {/* Data Control Actions */}
      <div className="space-y-3">
        <button className="w-full bg-gradient-to-br from-blue-500 to-purple-600 text-white py-4 rounded-2xl font-medium hover:scale-[1.02] active:scale-98 transition-transform flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20">
          <Download size={18} strokeWidth={2} />
          Download My Data
        </button>
        <button className="w-full bg-gradient-to-br from-red-500/10 to-rose-500/10 backdrop-blur-sm text-red-400 py-4 rounded-2xl font-medium hover:scale-[1.02] active:scale-98 transition-transform flex items-center justify-center gap-2 border border-red-500/30">
          <Trash2 size={18} strokeWidth={2} />
          Delete Account & Data
        </button>
      </div>
    </div>
  );
}

interface PrivacyToggleProps {
  label: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

function PrivacyToggle({ label, description, checked, onCheckedChange }: PrivacyToggleProps) {
  return (
    <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-sm font-medium mb-1">{label}</h3>
          <p className="text-xs text-gray-400">{description}</p>
        </div>
        <Switch
          checked={checked}
          onCheckedChange={onCheckedChange}
          className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900 ${
            checked ? "bg-gradient-to-r from-green-500 to-emerald-600" : "bg-gray-700"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out mt-0.5 ${
              checked ? "translate-x-5.5 ml-0.5" : "translate-x-0.5"
            }`}
          />
        </Switch>
      </div>
    </div>
  );
}
