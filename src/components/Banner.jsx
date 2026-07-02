"use client";
import React, { useState, useRef } from "react";
import {
    Button,
    Card,
    Accordion,
    AccordionItem,
    Avatar,
    Tooltip
} from "@heroui/react";


export default function Banner() {
    const [activeVideoId, setActiveVideoId] = useState(null);
    const historyRef = useRef(null);
    const videoList = [
        {
            id: "y2g8J0CbJeQ", // ইউটিউব ভিডিওর আইডি
            title: "মুক্তিযুদ্ধের মূল ফুটেজ ও সাক্ষাৎকার (ডকুমেন্টারি)"
        },
        {
            id: "hIYnw08L1dE", // আপনার অন্য ভিডিওর আইডি এখানে দিন
            title: "মুক্তিযুদ্ধের ২ নং সেক্টরের ইতিহাস"
        },
        {
            id: "TGjvHat4ngQ", // আপনার তৃতীয় ভিডিওর আইডি এখানে দিন
            title: "বিজয়ের গৌরবোজ্জ্বল মুহূর্ত"
        }
        // আরও ভিডিও যোগ করতে চাইলে নিচে এভাবে কমা দিয়ে বাড়িয়ে নিন...
    ];

    // কুইজ স্টেট
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [quizSubmitted, setQuizSubmitted] = useState(false);

    // স্মুথ স্ক্রл ফাংশন
    const scrollToHistory = () => {
        historyRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // টাইমলাইন ডেটা
    const timelineData = [
        { year: "1947", event: "ভারত বিভাগ ও পাকিস্তানের জন্ম" },
        { year: "1952", event: "রাষ্ট্রভাষা আন্দোলন ও রক্তক্ষয়ী সংগ্রাম" },
        { year: "1966", event: "বঙ্গবন্ধুর ঐতিহাসিক ৬ দফা দাবি" },
        { year: "1969", event: "ঐতিহাসিক গণঅভ্যুত্থান" },
        { year: "1970", event: "আওয়ামী লীগের নিরঙ্কুশ সংখ্যাগরিষ্ঠতা লাভ" },
        { year: "৭ মার্চ ১৯৭১", event: "বঙ্গবন্ধুর ঐতিহাসিক ভাষণ" },
        { year: "২৫ মার্চ ১৯৭১", event: "কালরাত্রির নৃশংস 'অপারেশন সার্চলাইট'" },
        { year: "২৬ মার্চ ১৯৭১", event: "বাংলাদেশের স্বাধীনতার ঘোষণা" },
        { year: "মার্চ-ডিসেম্বর", event: "রক্তক্ষয়ী মহান মুক্তিযুদ্ধ" },
        { year: "১৬ ডিসেম্বর ১৯৭১", event: "চূড়ান্ত বিজয় অর্জন" },
    ];
    return (
        <div>


            <div
                className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
                style={{
                    // আপনি চাইলে জাতীয় স্মৃতিসৌধ বা বিজয় দিবসের প্যারেডের আসল ইমেজ ইউআরএল এখানে বসাতে পারেন
                    backgroundImage: `linear-gradient(to bottom, rgba(5, 46, 22, 0.85), rgba(5, 22, 12, 0.9)), url('https://images.unsplash.com/photo-1621644788730-a80f0896cc81?q=80&w=1920')`,
                }}
            >
                {/* পতাকার লাল বৃত্তের আভা দেওয়ার জন্য ব্যাকগ্রাউন্ড ইফেক্ট */}
                <div className="absolute w-[350px] h-[350px] md:w-[600px] md:h-[600px] rounded-full bg-red-600/30 blur-3xl pointer-events-none z-0" />

                {/* মূল কন্টেন্ট এরিয়া */}
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center gap-6">

                    {/* অ্যানিমেটেড সাব-হেডিং */}
                    <span className="text-red-500 font-bold text-lg md:text-2xl tracking-widest uppercase animate-bounce">
                        বিজয় ৫০+ বছর
                    </span>

                    {/* মূল অ্যানিমেটেড শিরোনাম */}
                    <h1 className="text-4xl md:text-7xl font-extrabold text-white font-sans drop-shadow-lg tracking-wide leading-tight animate-pulse">
                        ১৬ ডিসেম্বর <span className="text-red-500">–</span> <span className="bg-gradient-to-r from-red-500 to-amber-500 bg-clip-text text-transparent">মহান বিজয় দিবস</span>
                    </h1>

                    <p className="text-gray-300 text-sm md:text-lg max-w-2xl font-light leading-relaxed">
                        বিনম্র শ্রদ্ধা ও ভালোবাসায় স্মরণ করি সেই বীর শহীদদের, যাদের সর্বোচ্চ আত্মত্যাগের বিনিময়ে আমরা পেয়েছি এই স্বাধীন মানচিত্র এবং লাল-সবুজের পতাকা।
                    </p>

                </div>

                {/* নিচের দিকে স্ক্রল করার একটি মৃদু ইশারা (ঐচ্ছিক) */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce z-10">
                    <span className="text-xs text-gray-400 tracking-widest uppercase">Scroll Down</span>
                    <div className="w-1 h-4 bg-red-500 rounded-full"></div>
                </div>



            </div>
            <div className="min-h-screen bg-stone-950 text-gray-100 font-sans selection:bg-red-600 selection:text-white">

                {/* =========================================================
          MAIN HISTORY CONTENT SECTION
         ========================================================= */}
                <div ref={historyRef} className="max-w-6xl mx-auto px-4 py-20 space-y-28">

                    {/* ১. Introduction */}
                    <section className="text-center max-w-3xl mx-auto space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold border-b-4 border-red-600 pb-3 inline-block">ভূমিকা ও তাৎপর্য</h2>
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed pt-4">
                            <strong className="text-red-500">বিজয় দিবস কী?</strong> বিজয় দিবস হলো বাঙালি জাতির হাজার বছরের ইতিহাসের শ্রেষ্ঠতম গৌরবোজ্জ্বল দিন। দীর্ঘ ৯ মাসের রক্তক্ষয়ী সশস্ত্র সংগ্রামের পর ১৯৭১ সালের ১৬ ডিসেম্বর পাকিস্তানি হানাদার বাহিনী যৌথবাহিনীর কাছে নিঃশর্ত আত্মসমর্পণ করতে বাধ্য হয়।
                        </p>
                        <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                            কেন ১৬ ডিসেম্বর উদযাপন করা হয়? এই দিনে ঢাকার রেসকোর্স ময়দানে (বর্তমান সোহরাওয়ার্দী উদ্যান) ৯৩,০০০ পাকিস্তানি সৈন্য আনুষ্ঠানিকভাবে আত্মসমর্পণ করে। বিশ্বমানচিত্রে জন্ম নেয় এক স্বাধীন, সার্বভৌম রাষ্ট্র—বাংলাদেশ।
                        </p>
                    </section>

                    {/* ১০. Inspirational Quotes */}
                    <section className="bg-emerald-950/40 border border-emerald-800/40 p-8 rounded-2xl text-center shadow-inner relative overflow-hidden">
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-600/10 rounded-full blur-2xl" />
                        <p className="text-xl md:text-3xl font-serif italic text-amber-400 font-bold">
                            &quot;এবারের সংগ্রাম আমাদের মুক্তির সংগ্রাম, এবারের সংগ্রাম স্বাধীনতার সংগ্রাম।&quot;
                        </p>
                        <span className="block mt-4 text-xs md:text-sm tracking-wider text-gray-400">— জাতির পিতা বঙ্গবন্ধু শেখ মুজিবুর রহমান (৭ই মার্চের ভাষণ)</span>
                    </section>

                    {/* ২. Interactive Timeline */}
                    <section className="space-y-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-center text-emerald-400">ইতিহাসের সময়রেখা (Timeline)</h2>
                        <div className="relative border-l-2 border-emerald-800 ml-4 md:ml-32 space-y-8">
                            {timelineData.map((item, index) => (
                                <div key={index} className="relative pl-6 md:pl-10">
                                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-red-600 border-4 border-stone-950" />
                                    <span className="text-xs font-mono font-bold bg-emerald-900/50 text-emerald-300 px-3 py-1 rounded-full border border-emerald-700/50">
                                        {item.year}
                                    </span>
                                    <p className="text-gray-300 mt-2 text-base font-medium">{item.event}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ৬. Facts & Statistics */}
                    <section className="space-y-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-center text-emerald-400">পরিসংখ্যান ও তথ্যসমূহ</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: "দীর্ঘ যুদ্ধ সময়", value: "৯ মাস" },
                                { label: "সামরিক সেক্টর", value: "১১ টি" },
                                { label: "অমর শহীদ", value: "৩০ লক্ষ" },
                                { label: "নির্যাতিত নারী", value: "২ লক্ষ+" },
                            ].map((stat, idx) => (
                                <Card key={idx} className="bg-stone-900 border border-stone-800 text-center p-6 flex flex-col items-center justify-center gap-2">
                                    <h3 className="text-2xl md:text-4xl font-extrabold text-red-500">{stat.value}</h3>
                                    <p className="text-xs md:text-sm text-gray-400">{stat.label}</p>
                                </Card>
                            ))}
                        </div>
                    </section>

                    {/* ৩. Key Events Cards */}
                    <section className="space-y-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-center text-emerald-400">গুরুত্বপূর্ণ অধ্যায়সমূহ</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { icon: "🌿", title: "ভাষা আন্দোলন", desc: "১৯৫২ সালে মাতৃভাষার মর্যাদার দাবিতে রাজপথে বুকের তাজা রক্ত ঢেলে দেয় বাঙালি তরুণরা, যা স্বাধীনতার প্রথম বীজ বপন করে।" },
                                { icon: "🎤", title: "৭ মার্চের ভাষণ", desc: "বঙ্গবন্ধুর ঐতিহাসিক ১৮ মিনিটের ভাষণ, যা ৭ কোটি মানুষকে সশস্ত্র যুদ্ধের জন্য চূড়ান্তভাবে প্রস্তুত করে।" },
                                { icon: "⚔️", title: "অপারেশন সার্চライト", desc: "২৫শে মার্চের কালরাত্রিতে নিরীহ ও নিরস্ত্র বাঙালিদের ওপর পাকিস্তানি সামরিক বাহিনীর বর্বর, নৃশংস ও কাপুরুষোচিত গণহত্যা।" },
                                { icon: "🇧🇩", title: "স্বাধীনতার ঘোষণা", desc: "২৬শে মার্চের প্রথম প্রহরে বঙ্গবন্ধুর স্বাধীনতার ঘোষণা এবং আনুষ্ঠানিকভাবে দখলদারদের বিরুদ্ধে সর্বাত্মক প্রতিরোধের ডাক।" },
                                { icon: "🪖", title: "মহান মুক্তিযুদ্ধ", desc: "ছাত্র, জনতা, কৃষক এবং আপামর সামরিক-বেসামরিক মানুষের অংশগ্রহণে ৯ মাসব্যাপী গেরিলা ও সম্মুখ যুদ্ধ।" },
                                { icon: "🏆", title: "আত্মসমর্পণ ও বিজয়", desc: "১৬ই ডিসেম্বর রেসকোর্স ময়দানে যৌথ কমান্ডের কাছে পাকিস্তানি বাহিনীর নিঃশর্ত নতি স্বীকার ও চূড়ান্ত বিজয়।" },
                            ].map((ev, i) => (
                                <Card key={i} className="bg-stone-900 border border-stone-800 shadow-xl hover:-translate-y-2 transition-transform duration-300 p-4 flex flex-col gap-3">
                                    <div className="flex gap-3 items-center">
                                        <div className="text-3xl bg-emerald-950 p-2 rounded-xl">{ev.icon}</div>
                                        <p className="text-lg font-bold text-white">{ev.title}</p>
                                    </div>
                                    <div className="text-gray-400 text-sm leading-relaxed">
                                        <p>{ev.desc}</p>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </section>

                    {/* ৪. Gallery */}
                    <section className="space-y-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-center text-emerald-400">ঐতিহাসিক গ্যালারি</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                {
                                    title: "৭ই মার্চের ঐতিহাসিক ভাষণ",
                                    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcBts55qZAa_5veq7Tm0KRHRMfRmNiuj0YAqLoakFMHVd4ZEScFZFMuDSh&s=10"
                                },
                                {
                                    title: "পাকিস্তানি বাহিনীর আত্মসমর্পণ",
                                    url: "https://chandpurtimes.com/wp-content/uploads/2019/12/pakistan-soldirs.jpg"
                                },
                                {
                                    title: "জাতীয় স্মৃতিসৌধ, সাভার",
                                    url: "https://upload.wikimedia.org/wikipedia/commons/7/7d/5.%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A7%80%E0%A6%AF%E0%A6%BC_%E0%A6%B8%E0%A7%8D%E0%A6%AE%E0%A7%83%E0%A6%A4%E0%A6%BF%E0%A6%B8%E0%A7%8C%E0%A6%A7.jpg"
                                },
                                {
                                    title: "মুক্তিকামী জনতার বিজয় উল্লাস",
                                    url: "https://cdn.banglatribune.net/contents/cache/images/640x0x1/uploads/media/2021/12/16/d14e5a361c521142ec775fe23c7e8067-61ba38a3ebddc.jpg"
                                }
                            ].map((img, index) => (
                                <div key={index} className="group relative overflow-hidden rounded-2xl bg-stone-900 aspect-video md:aspect-square border border-stone-800">
                                    <img
                                        src={img.url}
                                        alt={img.title}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex items-end p-4 opacity-100 transition-opacity">
                                        <span className="text-xs md:text-sm font-semibold text-white tracking-wide">{img.title}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* ৫. National Heroes (সংশোধিত - HeroUI v3 নিয়ম অনুযায়ী) */}
                    <section className="space-y-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-center text-emerald-400">জাতীয় বীরবৃন্দ</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Card className="bg-emerald-950/20 border border-emerald-800/40 p-5 flex flex-col gap-3 justify-center">
                                <div>
                                    <h3 className="text-xl font-bold text-amber-400 mb-2">জাতির পিতা</h3>
                                </div>
                                <div className="pt-2">
                                    <div className="inline-flex items-center gap-3">
                                        <Avatar size="md" color="success">
                                            <Avatar.Image
                                                src="https://c.files.bbci.co.uk/16039/production/_111196109_gettyimages-3270228.jpg"
                                                alt="বঙ্গবন্ধু শেখ মুজিবুর রহমান"
                                            />
                                            <Avatar.Fallback>🇧🇩</Avatar.Fallback>
                                        </Avatar>
                                        <div className="flex flex-col items-start">
                                            <span className="text-sm font-bold text-white">বঙ্গবন্ধু শেখ মুজিবুর রহমান</span>
                                            <span className="text-xs text-stone-400">স্বাধীনতার মহান স্থপতি ও অবিসংবাদিত নেতা</span>
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            <Card className="bg-stone-900 border border-stone-800 p-5 col-span-1 md:col-span-2 flex flex-col gap-3">
                                <div>
                                    <h3 className="text-xl font-bold text-emerald-400">৭ জন বীরশ্রেষ্ঠ ও সেক্টর কমান্ডারগণ</h3>
                                </div>
                                <div className="text-sm text-gray-400 leading-relaxed">
                                    <p className="mb-2">সর্বোচ্চ বীরত্ব ও আত্মত্যাগের স্বীকৃতিস্বরূপ ৭ জন অকুতোভয় যোদ্ধাকে <strong>&apos;বীরশ্রেষ্ঠ&apos;</strong> উপাধিতে ভূষিত করা হয়:</p>
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {["মহিউদ্দিন জাহাঙ্গীর", "হামিদুর রহমান", "মোস্তফা কামাল", "মোহাম্মদ রুহুল আমিন", "মতিউর রহমান", "মুन्সি আব্দুর রউফ", "নূর মোহাম্মদ শেখ"].map((hero, idx) => (
                                            <span key={idx} className="bg-stone-800 text-stone-300 px-3 py-1 rounded-full text-xs border border-stone-700">
                                                🎖️ {hero}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="mt-4 text-xs text-gray-500">সমগ্র বাংলাদেশকে যুদ্ধ পরিচালনার সুবিধার জন্য ১১টি সামরিক সেক্টরে বিভক্ত করা হয়েছিল এবং দক্ষ সেক্টর কমান্ডারগণ তা পরিচালনা করেন।</p>
                                </div>
                            </Card>
                        </div>
                    </section>

                    {/* ৭. Historical Documents */}
                    <section className="space-y-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-center text-emerald-400">ঐতিহাসিক দলিল ও নথিপত্র</h2>
                        <div className="bg-stone-900 rounded-2xl border border-stone-800 p-2">
                            <Accordion variant="splitted">
                                <AccordionItem key="1" aria-label="স্বাধীনতার ঘোষণা" title="📜 ২৬শে মার্চের স্বাধীনতার ঘোষণা">
                                    <p className="text-gray-400 text-sm leading-relaxed p-2">
                                        &quot;এটাই হয়তো আমার শেষ বার্তা, আজ থেকে বাংলাদেশ স্বাধীন। আমি বাংলাদেশের মানুষকে আহ্বান জানাচ্ছি, আপনারা যেখানেই থাকুন এবং যার যা কিছু আছে তা দিয়েই শেষ পর্যন্ত দখলদার বাহিনীকে প্রতিরোধ করুন...&quot; — বঙ্গবন্ধু শেখ মুজিবুর রহমান।
                                    </p>
                                </AccordionItem>
                                <AccordionItem key="2" aria-label="আত্মসমর্পণের দলিল" title="✒️ পাকিস্তানি বাহিনীর আত্মসমর্পণের দলিল (Instrument of Surrender)">
                                    <p className="text-gray-400 text-sm leading-relaxed p-2">
                                        ১৬ই ডিসেম্বর বিকাল ৪টা ৩১ মিনিটে রমনা রেসকোর্স ময়দানে আমির আবদুল্লাহ খান নিয়াজি ভারতের লেফট্যানেন্ট জেনারেল জগজিৎ সিং অরোরা&apos;র (যৌথ কমান্ডের পক্ষে) কাছে আত্মসমর্পণের দলিলে স্বাক্ষর করেন।
                                    </p>
                                </AccordionItem>
                            </Accordion>
                        </div>
                    </section>

                    {/* ৮. Documentary Section */}
                    <section className="space-y-8 px-4 py-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-center text-emerald-400">
                            ভিডিও ও ডকুমেন্টারি
                        </h2>

                        {/* গ্রিড কন্টেইনার: এখানে gap এবং মার্জিন ঠিক করা হয়েছে */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                            {videoList.map((video, index) => {
                                // চেক করা হচ্ছে এই নির্দিষ্ট ভিডিওটি প্লে করা হয়েছে কি না
                                const isCurrentVideoPlaying = activeVideoId === `${video.id}-${index}`;

                                return (
                                    <Card key={`${video.id}-${index}`} className="bg-stone-900 border border-stone-800 overflow-hidden w-full mx-auto">
                                        <div
                                            className="aspect-video bg-stone-950 flex items-center justify-center relative group cursor-pointer"
                                            onClick={() => setActiveVideoId(`${video.id}-${index}`)} // শুধুমাত্র এই ভিডিওর ইউনিক আইডি সেভ হবে
                                        >
                                            {!isCurrentVideoPlaying ? (
                                                // ভিডিও প্লে হওয়ার আগের অংশ (থাম্বনেইল ও প্লে বাটন)
                                                <>
                                                    {/* ব্যাকগ্রাউন্ড থাম্বনেইল ইমেজ */}
                                                    <div
                                                        className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-300"
                                                        style={{ backgroundImage: `url('https://img.youtube.com/vi/${video.id}/hqdefault.jpg')` }}
                                                    />

                                                    {/* প্লে বাটন */}
                                                    <div className="relative z-10 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform shadow-lg shadow-red-600/50">
                                                        ▶
                                                    </div>

                                                    {/* ক্যাপশন */}
                                                    <span className="absolute bottom-4 left-4 right-4 z-10 text-xs bg-black/70 px-3 py-1.5 rounded text-gray-300 line-clamp-1">
                                                        {video.title}
                                                    </span>
                                                </>
                                            ) : (
                                                // ক্লিক করার পর নির্দিষ্ট ইউটিউব ভিডিওটি এখানে লোড হবে
                                                <iframe
                                                    className="w-full h-full absolute inset-0"
                                                    src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                                                    title={video.title}
                                                    frameBorder="0"
                                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                    referrerPolicy="strict-origin-when-cross-origin"
                                                    allowFullScreen
                                                ></iframe>
                                            )}
                                        </div>
                                    </Card>
                                );
                            })}
                        </div>
                    </section>

                    {/* ৯. Quiz Section */}
                    <section className="max-w-xl mx-auto bg-stone-900 border border-stone-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-2xl relative">
                        <div className="absolute top-4 right-4 bg-red-600/10 text-red-400 font-mono text-xs px-2 py-1 rounded border border-red-900/30">
                            MINI QUIZ
                        </div>
                        <h3 className="text-xl font-bold text-white">আপনার জ্ঞান যাচাই করুন:</h3>
                        <p className="text-gray-300 font-medium">প্রশ্ন: বাংলাদেশ কত সালে চূড়ান্ত স্বাধীনতা লাভ করে?</p>

                        <div className="flex flex-col gap-3">
                            {[1970, 1971, 1972, 1973].map((year) => {
                                const isCorrect = year === 1971;
                                let btnColor = "default";

                                if (quizSubmitted) {
                                    if (isCorrect) btnColor = "success";
                                    else if (selectedAnswer === year) btnColor = "danger";
                                } else if (selectedAnswer === year) {
                                    btnColor = "primary";
                                }

                                return (
                                    <Button
                                        key={year}
                                        color={btnColor}
                                        variant={selectedAnswer === year || (quizSubmitted && isCorrect) ? "solid" : "bordered"}
                                        className="justify-start text-base font-sans"
                                        onPress={() => !quizSubmitted && setSelectedAnswer(year)}
                                    >
                                        {year} {quizSubmitted && isCorrect && " ✓"}
                                        {quizSubmitted && selectedAnswer === year && !isCorrect && " ✗"}
                                    </Button>
                                );
                            })}
                        </div>

                        <div className="flex justify-between items-center pt-2">
                            <Button
                                isDisabled={!selectedAnswer || quizSubmitted}
                                color="danger"
                                className="font-semibold"
                                onPress={() => setQuizSubmitted(true)}
                            >
                                উত্তর জমা দিন
                            </Button>
                            {quizSubmitted && (
                                <p className={`text-sm font-bold ${selectedAnswer === 1971 ? "text-emerald-400" : "text-red-500"}`}>
                                    {selectedAnswer === 1971 ? "সঠিক উত্তর! ধন্যবাদ।" : "ভুল উত্তর! সঠিকটি ১৯৭১।"}
                                </p>
                            )}
                        </div>
                    </section>

                </div>

                {/* Footer */}
                <footer className="border-t border-stone-900 py-8 text-center text-xs text-gray-600 bg-stone-950">
                    <p>১৬ ডিসেম্বর — মহান বিজয় দিবস </p>
                </footer>
            </div>
        </div>

    );
}