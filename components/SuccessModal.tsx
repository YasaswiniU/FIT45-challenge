"use client";
export default function SuccessModal({ open, points, onClose }:{ open:boolean; points:number; onClose:()=>void; }){
  if(!open) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 max-w-md mx-4 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Tasks Submitted!</h3>
        <p className="text-gray-600 mb-6">Great job! You earned <span className="font-bold text-green-600">{points} points</span> today.</p>
        <button onClick={onClose} className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">Continue</button>
      </div>
    </div>
  );
}