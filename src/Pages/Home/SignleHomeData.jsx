import React from 'react';

const SignleHomeData = ({data}) => {
    const fullStars = Math.floor(data.rating.number);
    const detalsDis = data.details.slice(0, 400)
    return (
        <div className=" bg-[#111111] rounded-[20px] border border-[#2a2a2a] overflow-hidden font-sans mb-6">
      
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-[18px] pb-[14px]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#e8500a] to-[#ff8c42] overflow-hidden flex-shrink-0">
            <img src="https://i.pravatar.cc/80?img=12" alt={data.author.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-[13.5px] font-medium text-[#e8e8e8] m-0">{data.author.name}</p>
            <p className="text-[11.5px] text-[#555] mt-[2px] m-0">{data.author.published_date}</p>
          </div>
        </div>
        <div className="flex gap-[14px]">
          <button className="bg-transparent border-none cursor-pointer p-0 group">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#e8500a] transition-colors">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
          <button className="bg-transparent border-none cursor-pointer p-0 group">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-[#e8500a] transition-colors">
              <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Title */}
      <p className="px-5 pb-[14px] text-[14px] md:text-[17px] font-semibold text-[#f0ece4] leading-[1.45] m-0" style={{ fontFamily: "'Playfair Display', serif" }}>
        {data.title}
      </p>

      {/* Image */}
      <div className="relative">
        <img src={data.thumbnail_url} alt={data.title} className="w-full h-[200px] object-cover block" />
        {data.others_info.is_trending && (
          <span className="absolute top-3 left-3 bg-[#e8500a] text-white text-[10px] font-semibold tracking-widest uppercase px-[10px] py-[3px] rounded-full">
            BREAKING
          </span>
        )}
      </div>

      {/* Body */}
      <div className="px-5 pt-[14px]">
        <p className="text-[12.5px] text-[#666] leading-[1.65] m-0 mb-[6px]">{detalsDis}...</p>
        <p href="#" className="text-[12.5px] font-semibold text-[#e8500a] no-underline inline-flex items-center gap-1">
          Read More
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#e8500a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </p>
      </div>

      {/* Divider */}
      <div className="h-[0.5px] bg-[#222] mx-5 my-[14px]" />

      {/* Footer */}
      <div className="flex items-center justify-between px-5 pb-[18px]">
        <div className="flex items-center gap-[3px]">
          {Array.from({ length: fullStars }).map((_, i) => (
            <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="#f59e0b">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          ))}
          <span className="text-[13px] font-medium text-[#e8e8e8] ml-[6px]">{data.rating.number}</span>
        </div>
        <div className="flex items-center gap-[6px] text-[#555] text-[12.5px]">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
          </svg>
          {data.total_view}
        </div>
      </div>

    </div>
    );
};

export default SignleHomeData;