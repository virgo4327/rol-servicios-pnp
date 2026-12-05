import type { Persona } from '../data/turnos';

interface PersonCardProps {
  persona: Persona;
  tuvoCaso?: boolean;
  estado?: 'Activo' | 'Vacaciones' | 'Ausente';
  esSiguiente?: boolean;
  fechaUltimoCaso?: string;
}

export default function PersonCard({ 
  persona, 
  tuvoCaso = false, 
  estado = 'Activo', 
  esSiguiente = false,
  fechaUltimoCaso = ''
}: PersonCardProps) {
  const esVacaciones = estado === 'Vacaciones';
  const esAusente = estado === 'Ausente';

  return (
    <div 
      className={`relative p-3 sm:p-4 rounded-xl border transition-all duration-300 ${
        esSiguiente 
          ? 'bg-pnp-light border-accent ring-2 ring-accent/50 shadow-[0_0_12px_rgba(255,140,18,0.25)] scale-[1.02]' 
          : esVacaciones
            ? 'bg-vacaciones/10 border-vacaciones/40 opacity-60'
            : esAusente
              ? 'bg-ausente/10 border-ausente/50'
              : tuvoCaso
                ? 'bg-pnp-medium/60 border-pnp-border hover:bg-pnp-light/80'
                : 'bg-pnp-light border-pnp-border hover:bg-pnp-border'
      }`}
    >
      {esSiguiente && (
        <div className="absolute -top-2.5 -right-1 bg-accent text-pnp-dark text-[9px] font-extrabold px-2 py-0.5 rounded-full shadow-md animate-bounce flex items-center gap-1 z-10">
          <span>🎯</span> SIGUIENTE
        </div>
      )}
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div
            className="w-3 h-3 sm:w-4 sm:h-4 rounded-full shadow-inner flex-shrink-0"
            style={{ backgroundColor: persona.color }}
          ></div>
          <div className="min-w-0">
            <h3 className="font-bold text-sm sm:text-base text-ink truncate">
              {persona.apellido}
            </h3>
            <p className="text-[10px] sm:text-xs text-ink/70 font-medium">
              {persona.grado}
            </p>
          </div>
        </div>

        {/* Badges / Estados */}
        <div className="flex flex-wrap items-center gap-1 sm:self-center">
          {esVacaciones ? (
            <span className="bg-vacaciones/20 text-vacaciones border border-vacaciones/40 text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded">
              🌴 Vacaciones
            </span>
          ) : esAusente ? (
            <span className="bg-ausente/20 text-ausente border border-ausente/40 text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded">
              🤒 Ausente
            </span>
          ) : (
            <>
              {tuvoCaso ? (
                <span className="bg-pnp-light text-ink/70 border border-pnp-border text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded">
                  🔘 Tuvo Caso
                </span>
              ) : (
                <span className="bg-pendiente/20 text-pendiente border border-pendiente/40 text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded animate-pulse">
                  🔵 Pendiente
                </span>
              )}
            </>
          )}
        </div>
      </div>
      
      {fechaUltimoCaso && (
        <div className="mt-2 pt-1.5 border-t border-pnp-border/40 text-[9px] sm:text-[10px] text-ink/70">
          Último caso: <span className="text-ink font-semibold">{fechaUltimoCaso}</span>
        </div>
      )}
    </div>
  );
}

