import { AlertTriangle } from 'lucide-react'

interface ErrorTileProps {
  message?: string
}

export default function ErrorTile({ message }: ErrorTileProps) {
  return (
    <div className="sm:col-span-2 rounded-2xl bg-[#111520] border border-red-500/20 p-6 flex flex-col items-center justify-center gap-3 min-h-[160px]">
      <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
        <AlertTriangle size={18} className="text-red-400" />
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold text-[#e8ecf4]">Couldn&apos;t load courses</p>
        <p className="text-xs text-[#8899b4] mt-1">
          {message ?? 'Check your Supabase connection and try again.'}
        </p>
      </div>
    </div>
  )
}
