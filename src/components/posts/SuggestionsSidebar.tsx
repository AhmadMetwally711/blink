import { Users, Search, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

// استبدل الـ _id بالـ ids الحقيقية (من الـ API)
const friends = [
  { _id: "REPLACE_WITH_REAL_ID_1", name: "Ahmed Abd Al-Muttalib", handle: "ahmedmutti", followers: 216 },
  { _id: "REPLACE_WITH_REAL_ID_2", name: "Alaa Ashraf", handle: "alaaashraf", followers: 167 },
  { _id: "REPLACE_WITH_REAL_ID_3", name: "abdalla diaa", handle: "abdalla_diaa", followers: 90 },
];

export default function SuggestionsSidebar() {
  return (
    <div className="w-full rounded-2xl bg-white p-4 shadow-md sm:rounded-3xl sm:p-5 sm:shadow-lg">
      {/* header */}
      <div className="mb-4 flex items-center gap-2 sm:mb-5 sm:gap-3">
        <Users className="size-[18px] text-blue-500 sm:size-5" />
        <h2 className="flex-1 text-sm font-bold text-slate-900 sm:text-base">
          Suggested Friends
        </h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600 sm:text-sm">
          5
        </span>
      </div>

      {/* search */}
      <div className="relative mb-4 sm:mb-5">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          placeholder="Search friends..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm placeholder:text-slate-400 sm:rounded-2xl sm:py-2.5"
        />
      </div>

      {/* list */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-1">
        {friends.map((friend) => (
          <div
            key={friend._id}
            className="rounded-xl border border-slate-200 p-3 sm:rounded-2xl sm:p-4"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                to={`/profile/${friend._id}`}
                className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-200 text-sm font-bold text-slate-600 sm:size-10">
                  {friend.name[0].toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-slate-900 hover:underline">
                    {friend.name}
                  </p>
                  <p className="truncate text-xs text-slate-400">
                    @{friend.handle}
                  </p>
                </div>
              </Link>

              <button className="flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-blue-500 hover:bg-blue-100 sm:gap-1.5 sm:rounded-xl sm:px-3 sm:py-2 sm:text-sm">
                <UserPlus size={14} />
                Follow
              </button>
            </div>

            <span className="mt-2 inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500 sm:mt-3">
              {friend.followers} followers
            </span>
          </div>
        ))}
      </div>

      {/* footer */}
      <button className="mt-4 w-full rounded-xl border border-slate-200 bg-slate-50 py-2 text-sm font-bold text-slate-800 hover:bg-slate-100 sm:rounded-2xl sm:py-2.5">
        View more
      </button>
    </div>
  );
}