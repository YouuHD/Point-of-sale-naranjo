export function ProductSkeleton() {
  return (
    <div className="rounded-2xl border-2 border-[#e5e5e5] p-5 h-[180px] flex flex-col justify-between animate-pulse">
      <div>
        {/* Círculo del Icono */}
        <div className="size-12 rounded-xl bg-[#e5e5e5] dark:bg-neutral-700" />
        {/* Título del producto */}
        <div className="h-4 w-3/4 rounded bg-[#e5e5e5] dark:bg-neutral-700 mt-4" />
        {/* Descripción */}
        <div className="h-3 w-1/2 rounded bg-[#e5e5e5] dark:bg-neutral-700 mt-2" />
      </div>
      {/* Precio */}
      <div className="h-4 w-1/4 rounded bg-[#e5e5e5] dark:bg-neutral-700 mt-4" />
    </div>
  );
}