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
      className={`relative p-3 sm:p-4 rounded-xl border shadow-sm transition-ui ${
        esSiguiente 
          ? 'bg-white border-accent ring-2 ring-accent/50 shadow-md scale-[1.02]' 
          : esVacaciones
            ? 'bg-pnp-dark/40 border-pnp-border/40 opacity-60'
            : esAusente
              ? 'bg-ausente/10 border-ausente/50'
              : tuvoCaso
                ? 'bg-pnp-dark/30 border-pnp-border/40 hover-soft'
                : 'bg-white border-pnp-border/40 hover-lift'
      }`}
    >
      {esSiguiente && (
        <div className="absolute -top-2.5 -right-1 bg-accent text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full shadow-md flex items-center gap-1 z-10">
          SIGUIENTE
        </div>
      )}
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="min-w-0">
            <h3 className="font-bold text-sm sm:text-base text-ink truncate">
              {persona.apellido}
            </h3>
            <p className="text-[10px] sm:text-xs text-ink/70 font-medium truncate">
              {persona.grado}
            </p>
          </div>
        </div>

        {/* Badges / Estados */}
        <div className="flex flex-wrap items-center gap-1 sm:self-center">
          {esVacaciones ? (
            <span className="bg-vacaciones/20 text-vacaciones border border-vacaciones/40 text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-vacaciones"></span> Vacaciones
            </span>
          ) : esAusente ? (
            <span className="bg-ausente/20 text-ausente border border-ausente/40 text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-ausente"></span> Ausente
            </span>
          ) : (
            <>
              {tuvoCaso ? (
                <span className="bg-pnp-light text-ink/70 border border-pnp-border text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-tuvo-caso"></span> Tuvo Caso
                </span>
              ) : (
                <span className="bg-pendiente/20 text-pendiente border border-pendiente/40 text-[9px] sm:text-[10px] font-semibold px-1.5 py-0.5 rounded flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-pendiente"></span> Pendiente
                </span>
              )}
            </>
          )}
        </div>
      </div>
      
      {fechaUltimoCaso && (
        <div className="mt-2 pt-1.5 border-t border-pnp-border/40 text-[9px] sm:text-[10px] text-ink/70 truncate">
          Último caso: <span className="text-ink font-semibold">{fechaUltimoCaso}</span>
        </div>
      )}
    </div>
  );
}

