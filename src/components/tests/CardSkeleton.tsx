export default function CardSkeleton() {
  return (
    <div className="flex w-[42vw] shrink-0 flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100 sm:w-[190px]">
      <div className="h-24 w-full animate-pulse bg-slate-200" />
      <div className="flex flex-col gap-2 p-3">
        <div className="h-3 w-3/4 animate-pulse rounded bg-slate-100" />
        <div className="h-2.5 w-1/2 animate-pulse rounded bg-slate-100" />
        <div className="mt-1 h-8 w-full animate-pulse rounded-xl bg-slate-100" />
      </div>
    </div>
  );
}