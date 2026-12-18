type CurrentAffairItem = {
  title: string;
  imageUrl: string;
  date: string;
  source?: string;
};

const CURRENT_AFFAIRS: CurrentAffairItem[] = [
  {
    title: "RBI holds repo rate steady at 6.5% for third consecutive review",
    imageUrl: "/images/current-affairs/rbi.jpg",
    date: "26 Jul 2026",
    source: "The Hindu",
  },
];

export default function CurrentAffairsCard() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-black">Today's Current Affairs</h3>
        <a href="/current-affairs" className="text-sm font-medium text-black underline underline-offset-2">
          View all →
        </a>
      </div>

      <div className="flex flex-col divide-y divide-slate-100">
        {CURRENT_AFFAIRS.map((item) => (
          <div key={item.title} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-base font-medium leading-snug text-black">{item.title}</p>
              <div className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500">
                <span>{item.date}</span>
                {item.source && (
                  <>
                    <span>•</span>
                    <span>{item.source}</span>
                  </>
                )}
              </div>
            </div>
            <img src={item.imageUrl} alt="" className="h-14 w-14 flex-shrink-0 rounded-lg object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}