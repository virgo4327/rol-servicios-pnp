import type { Turno } from '../data/turnos';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { X } from 'lucide-react';

interface TurnDetailsProps {
  turno: Turno | null;
  onClose: () => void;
}

export default function TurnDetails({ turno, onClose }: TurnDetailsProps) {
  if (!turno) return null;
  
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className="bg-pnp-medium p-8 rounded-2xl border-4 border-accent shadow-2xl max-w-md w-full animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-6">
          <h3 className="text-3xl font-bold text-accent">?? Detalles del Turno</h3>
          <button
            onClick={onClose}
            className="text-ink/70 hover:text-ink transition-ui p-2 hover:bg-pnp-light rounded-lg active:scale-[0.94]"
          >
            <X size={28} />
          </button>
        </div>
        
        <div className="space-y-6">
          <div className="bg-pnp-dark p-4 rounded-xl border border-pnp-border">
            <p className="text-sm text-ink/70 mb-2">?? Fecha</p>
            <p className="text-2xl font-bold text-ink">
              {format(turno.fecha, "EEEE, d 'de' MMMM 'de' yyyy", { locale: es })}
            </p>
          </div>
          
          <div className="bg-pnp-dark p-4 rounded-xl border border-pnp-border">
            <p className="text-sm text-ink/70 mb-3">?? Personal Asignado</p>
            <div className="flex items-center gap-4 bg-pnp-medium p-4 rounded-lg">
              <div
                className="w-10 h-10 rounded-full shadow-xl flex-shrink-0"
                style={{ backgroundColor: turno.persona.color }}
              ></div>
              <div>
                <p className="font-bold text-ink text-xl">
                  {turno.persona.grado} {turno.persona.apellidoCompleto}
                </p>
                <p className="text-base text-ink/70">{turno.persona.nombre}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-pnp-dark p-4 rounded-xl border border-pnp-border">
            <p className="text-sm text-ink/70 mb-1">?? Duración del Turno</p>
            <p className="text-xl font-bold text-ink">24 horas</p>
          </div>
        </div>
        
        <button
          onClick={onClose}
          className="w-full mt-6 bg-accent hover:bg-accent/90 text-white font-bold py-3 px-4 rounded-lg transition-ui active:scale-[0.98] shadow-lg hover:shadow-xl"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
