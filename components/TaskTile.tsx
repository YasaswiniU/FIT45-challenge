"use client";
export default function TaskTile({
  title, type, options, points, completed, value, disabled, onToggle, onChange
}:{
  title:string; type:"check"|"number"|"text"|"choice"; options?:string[]; points:number;
  completed:boolean; value:string; disabled:boolean; onToggle:()=>void; onChange:(v:string)=>void;
}){
  return (
    <div className={`p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 ${completed? 'completed-task border-green-300 text-white':'border-gray-200 hover:border-blue-300 hover:shadow-md'}`} onClick={()=> !disabled && onToggle()}>
      <div className="flex items-center">
        <div className="text-3xl mr-4">{completed ? "✅" : "📝"}</div>
        <div className="flex-1">
          <h3 className={`text-lg font-semibold ${completed? 'text-white':'text-gray-800'}`}>{title}</h3>
          <p className={`text-sm ${completed? 'text-green-100':'text-gray-600'}`}>{type === "check" ? "Mark complete" : "Provide a value and mark complete"}</p>
        </div>
        <div className="flex items-center">
          <span className={`text-sm font-medium mr-4 ${completed? 'text-white':'text-blue-600'}`}>{points} pts</span>
          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${completed? 'bg-white border-white':'border-gray-300'}`}>
            {completed && <div className="w-3 h-3 bg-green-500 rounded-full" />}
          </div>
        </div>
      </div>
      {type !== "check" && (
        <div className="mt-3" onClick={(e)=> e.stopPropagation()}>
          {type === "choice" ? (
            <select className={`w-full px-3 py-2 rounded-lg border ${completed? 'bg-white/90 text-gray-800':'bg-white'}`} disabled={disabled} value={value} onChange={e=> onChange(e.target.value)}>
              <option value="">Select</option>
              {(options||[]).map(o=> <option key={o} value={o}>{o}</option>)}
            </select>
          ) : (
            <input className={`w-full px-3 py-2 rounded-lg border ${completed? 'bg-white/90 text-gray-800':'bg-white'}`} placeholder="Value / keyword / number" disabled={disabled} value={value} onChange={e=> onChange(e.target.value)} />
          )}
        </div>
      )}
    </div>
  );
}