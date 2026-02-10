export default function Footer() {
  const socials = [
    { name: 'YouTube', color: 'bg-red-600', link: '#' },
    { name: 'WhatsApp', color: 'bg-green-500', link: '#' },
    { name: 'Facebook', color: 'bg-blue-600', link: '#' },
    { name: 'GitHub', color: 'bg-gray-800', link: '#' },
    { name: 'Twitter', color: 'bg-black border border-white/20', link: '#' }
  ];

  return (
    <footer className="glass-morphism mt-20 p-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
        <div>
          <h4 className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">TECH_ARCHIVE</h4>
          <p className="text-gray-500 text-sm">Documenting the rise of the machines since 1945.</p>
        </div>
        
        <div className="flex flex-wrap gap-3 justify-center">
          {socials.map((s) => (
            <button key={s.name} className={`${s.color} px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-tighter hover:scale-110 transition-all`}>
              {s.name}
            </button>
          ))}
        </div>

        <div className="md:text-right text-gray-400 text-sm">
          <p>© 2026 Future Computing Inc.</p>
          <p className="text-cyan-500 font-mono">Status: Online</p>
        </div>
      </div>
    </footer>
  );
}