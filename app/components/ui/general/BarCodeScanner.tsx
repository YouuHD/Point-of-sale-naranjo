
import { Button } from "../button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../general/Dialog"
import { useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { useEffect, useRef } from "react";

const playBeep = () => {
    if (typeof window === "undefined") return;
  const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(1000, audioCtx.currentTime); // Frecuencia en Hz (tono agudo)
  gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime); // Volumen

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.1); // Duración: 100ms
};

interface BarcodeScannerProps {
  onCodeScanned: (code: string) => void; // Callback para mandar el código al formulario padre
}

export default function BarcodeScannerDialog({ onCodeScanned }: BarcodeScannerProps){

    const [open, setOpen] = useState(false);
    const [scannedCode, setScannedCode] = useState<string | null>(null);
    const readerRef = useRef<HTMLDivElement>(null);
    const scannerRef = useRef<Html5Qrcode | null>(null);

    useEffect(() => {
    // 1. Evitar SSR y solo actuar si el Dialog está abierto
    if (typeof window === "undefined" || !open) return;

    // Un pequeño timeout asegura que Radix ya terminó de inyectar el div en el DOM
    const initTimeout = setTimeout(() => {
      if (!readerRef.current) return;

      const scanner = new Html5Qrcode("reader");
      scannerRef.current = scanner;

      scanner.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 150 }, // Los códigos de barra son rectangulares, no cuadrados
          aspectRatio: 1.777778 // Opcional: fuerza formato 16:9 para mejor enfoque
        },
        (decodedText) => {
          // Evitamos procesar repetidamente el mismo código en el mismo milisegundo
          setScannedCode((prev) => {
            if (prev !== decodedText) {
              playBeep(); // 🔊 Reproduce el sonido de éxito
              return decodedText;
            }
            return prev;
          });
        },
        (errorMessage) => {
          // Demasiado ruidoso en consola, mejor dejarlo pasar silenciosamente
          
        }
      ).catch((err) => {
        console.error("Error al iniciar la cámara:", err);
        alert("Error de cámara en celular: " + err);
      });
    }, 150);

    // Función de limpieza al cerrar el diálogo o desmontar
    return () => {
      clearTimeout(initTimeout);
      
      if (scannerRef.current && scannerRef.current.isScanning) {
        scannerRef.current
          .stop()
          .then(() => {
            scannerRef.current?.clear();
          })
          .catch((error) => {
            console.error("Error al detener el escáner:", error);
          });
      }
    };
  }, [open]);

    // Al cerrar el modal por cualquier razón, limpiamos el código temporal
    const handleOpenChange = (isOpen: boolean) => {
        setOpen(isOpen);
        if (!isOpen) setScannedCode(null);
    };

    const handleContinuar = () => {
        if (scannedCode) {
        onCodeScanned(scannedCode); // Envía el código al input de tu vista/formulario principal
        handleOpenChange(false); // Cierra el modal
        }
    };
    return(
        <>
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button variant="outline">Escanear Código</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    Escanea el código de barras
                </DialogHeader>
                <DialogDescription>Coloca el producto cercano a la cámara para poderlo escanear</DialogDescription>
                <div className="overflow-hidden rounded-lg bg-black">
                    <div id="reader" ref={readerRef} className="w-full" />
                </div>

                {/* Mostramos el código detectado si existe */}
                {scannedCode && (
                <div className="mt-2 rounded bg-green-50 p-2 text-center border border-green-200">
                    <span className="text-xs font-semibold text-green-700 uppercase tracking-wider block">Detectado:</span>
                    <span className="text-lg font-mono font-bold text-green-900">{scannedCode}</span>
                </div>
                )}

                <DialogFooter>
                    
                    <DialogClose>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button 
                        onClick={handleContinuar} 
                        disabled={!scannedCode}>Continuar</Button>
                </DialogFooter>
            </DialogContent>
            
        </Dialog>

        </>
    )
}

