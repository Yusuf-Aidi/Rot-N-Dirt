// Placeholder foto. Isi src (Supabase Storage) untuk foto asli.
export default function Photo({label,src,className=''}){
 return <div className={'flex items-end overflow-hidden bg-gradient-to-b from-surface to-line '+className}>
  {src?<img src={src} alt={label} className="h-full w-full object-cover"/>:<span className="p-3 font-mono text-xs text-muted">{label}</span>}
 </div>
}
