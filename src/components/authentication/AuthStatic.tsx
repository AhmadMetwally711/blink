import React from "react";

interface Ibrand {
  key: string;
  value: string;
}

const brandInfo: Ibrand[] = [
  { key: "Launched", value: "2026" },
  { key: "Active Users", value: "2M+" },
  { key: "Posts Daily", value: "500K+" },
  { key: "Countries", value: "40+" },
  { key: "Communities", value: "10K+" },
];

export default function AuthStatic() {
  return (
    <>
      <h1 className="text-main font-extrabold text-3xl mt-3 mb-1">Blink</h1>
      <p className="text-[22px] font-semibold">
        Connect with friends and the world around you on Blink.
      </p>

      <div className="bg-white border rounded-2xl border-slate-200 shadow-sm my-5 shadow-main p-4">
        <h2 className="text-sm text-main tracking-wider font-bold uppercase">
          About Blink
        </h2>
        <p className="font-bold text-base my-3">
          Share Every Moment, In a Blink
        </p>

        <p className="text-sm text-slate-500 mb-3">
          Blink is a social networking platform that lets you share moments,
          follow people you care about, and join communities built around your
          interests. Post photos and thoughts, chat with friends, and discover
          what's happening around the world, all in one fast and simple place.
        </p>

        <div className="grid md:grid-cols-3 gap-3">
          {brandInfo.map((element) => (
            <div
              key={element.key}
              className="border bg-[#f2f6ff] border-blue-300 rounded-2xl p-3"
            >
              <p className="text-main font-semibold text-[18px]">
                {element.value}
              </p>
              <span className="uppercase text-slate-500 text-[12px] font-semibold">
                {element.key}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
