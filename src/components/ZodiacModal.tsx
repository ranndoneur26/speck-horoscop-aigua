import React from 'react';
import { signs, ZodiacSign } from '../data/signs';
import ZodiacIcon from './ZodiacIcon';
import { formatBaduBold } from '../utils/formatText';
import { motion } from 'framer-motion';

interface ZodiacModalProps {
    sign: ZodiacSign;
    onClose: () => void;
    onGoHome?: () => void;
}

const ZodiacModal: React.FC<ZodiacModalProps> = ({ sign, onClose, onGoHome }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-[#1a2a62]/90 backdrop-blur-xl"
            />

            {/* Modal Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-dark rounded-[2.5rem] shadow-2xl border border-white/20 p-8 md:p-12 custom-scrollbar"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left Column: Sign Details */}
                    <div className="space-y-10">
                        <div className="flex items-center gap-6 min-w-0">
                            <div className={`shrink-0 p-5 rounded-3xl bg-white/5 border border-white/10 text-cyan-400`}>
                                <ZodiacIcon id={sign.id} className="w-16 h-16" />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-3xl md:text-[2.4rem] font-black uppercase tracking-tight leading-none mb-1 whitespace-nowrap">{sign.nombre}</h2>
                                <div className="flex flex-col">
                                    <p className="text-white/40 text-[10px] font-mono mb-1">0{(signs.findIndex(s => s.id === sign.id) + 1).toString().slice(-2)} / 12</p>
                                    <p className="text-cyan-400 font-bold tracking-widest text-xs uppercase">{sign.fechas}</p>
                                    <p className="text-slate-400 italic text-sm mt-2">"{formatBaduBold(sign.subtitulo)}"</p>
                                </div>
                            </div>
                        </div>

                        <section>
                            <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-400/60 font-bold mb-4">Predicción 2027</h3>
                            <p className="text-lg md:text-xl text-slate-100 leading-relaxed font-light">
                                {formatBaduBold(sign.prediccion, 'font-bold text-white')}
                            </p>
                        </section>

                        <section className="opacity-80">
                            <h4 className="text-[10px] uppercase tracking-[0.2em] text-cyan-400 font-bold mb-2">Recomendación de Equipamiento</h4>
                            <p className="text-xs text-slate-300 font-medium">
                                {formatBaduBold(sign.recomendacion, 'font-bold text-white')}
                            </p>
                        </section>

                        <section className="bg-white/5 border border-white/5 rounded-3xl p-6">
                            <h4 className="text-xs uppercase tracking-[0.2em] text-cyan-300 font-bold mb-3 flex items-center gap-2">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                </svg>
                                Nota de Eficiencia
                            </h4>
                            <p className="text-sm text-slate-300 leading-relaxed italic">
                                "{formatBaduBold(sign.conciencia, 'font-bold text-white')}"
                            </p>
                        </section>

                        <section className="bg-cyan-500/10 border border-cyan-500/20 rounded-3xl p-6">
                            <h4 className="text-xs uppercase tracking-[0.2em] text-cyan-400 font-bold mb-3 flex items-center gap-2">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                                </svg>
                                Consejo para instalaciones deportivas
                            </h4>
                            <p className="text-sm text-slate-200 leading-relaxed">
                                "{formatBaduBold(sign.consejo, 'font-bold text-white')}"
                            </p>
                        </section>
                    </div>

                    {/* Right Column: Product Info */}
                    <div className="space-y-8">
                        <div className="relative aspect-square w-full rounded-[2rem] overflow-hidden bg-white group border border-white/10 shadow-xl">
                            <img
                                src={sign.imageUrl}
                                alt={sign.productName}
                                className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>

                        <a
                            href={sign.productUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-6 bg-white/5 border border-white/10 hover:border-cyan-400/40 hover:bg-white/10 rounded-3xl gap-4 transition-all group"
                        >
                            <div className="min-w-0">
                                <h5 className="text-base font-medium text-white mb-1 group-hover:text-cyan-300 transition-colors">
                                    {formatBaduBold(sign.productName, 'font-extrabold')}
                                </h5>
                                <p className="text-xs text-cyan-400/90 break-all underline underline-offset-4 decoration-cyan-400/40 group-hover:text-cyan-300">
                                    {sign.productUrl}
                                </p>
                            </div>
                            <div className="shrink-0 p-3 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:text-cyan-300 transition-colors">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                                </svg>
                            </div>
                        </a>
                    </div>
                </div>

                {/* Footer info in Modal */}
                <div className="mt-12 pt-8 border-t border-white/5 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/20 font-bold">
                    <span className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={onGoHome ?? onClose}
                            aria-label="Volver a la página de inicio"
                            className="relative inline-flex items-center justify-center px-4 py-2 opacity-70 hover:opacity-100 hover:scale-105 transition-all cursor-pointer focus:outline-none"
                        >
                            <div className="absolute inset-0 bg-gradient-radial from-white/80 via-white/30 to-transparent blur-sm rounded-[100%]" />
                            <img src="/images/specklogo.png" alt="Speck" className="relative z-10 h-[1.3em] w-auto" />
                        </button>
                        - Soluciones para la piscina
                    </span>
                    <span>Ref: {sign.id}-2027-H2O</span>
                </div>
            </motion.div>
        </div>
    );
};

export default ZodiacModal;
