import Image from "next/image";
import Link from "next/link";

import { AppIcon } from "@/components/layout/icon";

const heroImages = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbwpP5GnqiFPjtadOoq6iEcnJ5v8DhEKZih0g-TnfE9CJKhKHFUIwtK7CF9W6iUc3qTZF9EJZ4fkWpN0QUtPSxPq2HOJ9_Mof1kx9i55zp3-bO4RKJA8nTfg0v6n5bGRELPVBKZccF6yt085i7x-B61F1WiGZr2aiWKCXyuxoANQL_RLAJIM61BOYfK8B0gFlTcPhsk0Ldo9Zf5Gob1YBEKDL4Gg1shkOYJ21HmzWNxfAl3dmJnr9ptmYsbLMQIYOXiNhe4hrBjWVT",
    alt: "stylish person wearing oversized thrifted street wear in a minimalist architectural setting with soft blue lighting",
    label: "Thrift Style",
    tall: true
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoFwlA09sQDbcXw8b9okaU9e5IJeTBhyhLNeG5juiRgofULVYNJfUsYtWBY3zHmQypcCCC57HdivZMJZRze_xZjKCB5TEWmqUikAelrebS8lB_J2Q8lw2kpbPHAFOZOQGV684kZkLS8cIn99Jeyyaq9SjPDWFXGZy4-sN1OrX7rwspIK_eccjSa-WdBNivLv-9LJbcwIgkhCjuWP7TUd6_DBY_FVWTjX1GF9vH-mdj_yWFmja8TuhnX6puoYWpjfjYxZa8scPcqXv3",
    alt: "clean minimalist product shot of a luxury watch with ethereal light reflections and soft purple shadows",
    label: "Curated",
    tall: false
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDn5werq75g0V10zI26jI-lGF-MsJvAfmKBUUCJT4rI3BbZT8-wqNPSmD83wsh3_MIkACUF7kOMB-9lno9UQcHVNqippHgH-ma-qCy49de8UV_26-meBb3q0sHmp1hv6ecQMgeREIMZBZROIGaTSWHbj56wQdQED3owuVElsWsSNhOiKBp03zSEFVvXWUWSVnDyM8JlL2l5zxpgYPUfoooWljVFrU8qoBIK_N5c40fic6yFzvYVHAcTpWvSmDB6viS8rNyGNfvW1CVC",
    alt: "vibrant abstract art piece with flowing periwinkle and pink colors, organic shapes, and a grainy premium texture",
    label: "Handmade",
    tall: false
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVFTIZUSu602IxtGAWjov9VycokdG2iW3Og-SZetpwlvv-_hVpHFGy_kzyV3Xu0RG0VHcKJFDHZGkjj5ou3RdodkQjxNsmZjg0qfLlBy-FqTKtHUs3JlkxbTIiWXX9M-GkbDTfAc2DUVS4WjO4s_vBPsx_RPNZz60uFvki0XLXLGjhROeyy0SUjFUr5FAMKqT6_7p2y3eu_lhDdSQ6qHX5ThdBA-pspR8krYe0S7i5wPLgUeHPm1ljSwuwhmGxS0ctfZpzPP1jjtTm",
    alt: "vintage leather sneakers on a clean white surface with artistic lens flare and soft violet ambient light",
    label: "Grails",
    tall: true
  }
];

const categoryChips = [
  "All Goods",
  "Food & Treats",
  "Handmade Art",
  "Thrift Clothes",
  "Thrift Shoes",
  "Tech Essentials",
  "Books"
];

const featuredDrops = [
  {
    title: "Retro Runner V1",
    price: "$45",
    seller: "by ThriftKings",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3D69MubH5sIb7yLHt4MrscZU7wKih-akqYs-6JAaX5KUOI5N4Lr-Mt_hO0hyaqemhiMdqn7cd9iw4pzx4m2frNCqgfJ6lrrBTcQ2omDIG94oMHeGUiHeL5vskDSeRtihipUpEWPP0dL2GuWCV4IECb2rZJ9vwRPZbEBM1tGlyMbi2R9Rus8_npu4Dp4HUUFu_wSu8CtQlzeMQWT3QDBllaqTyIKsb-9FdcZNEr-PJwhGLVxn4FpWzBNCctiQ9IK7C9rK1ZmIAslwQ",
    sellerImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCF1vHoyYqNUiBqU2bUF0wauYKxf5q4Qwy3_R5OQY7_s9JFSvggD0VcvRGKyhXvYBxL9THzkTxAtqncJe5bOWvXVUkni4YiKAg3WmzdPyDnGHRgaGE2_jSgCDQPbfUGQp6Li3ApmcHhKOTXxDDuzn3rEyXUWHLdzLDYe7fGmu3ArdTKKRYdCSKD9FoaQP9peqM-LkZN1dtNkyXBfiGPeCB0NN_TpV63C7dSO1fDwuq8wWYl1knQpn8MYhOhzmnRuiYEJvAePVDKgBC0",
    offset: false
  },
  {
    title: "Organic Ceramic Bowl",
    price: "$28",
    seller: "by ClayStudio",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDxzYTlyz_ah9kqs6geDgaD22fmKPHM9hZKBUMFGB7CmasYplxF_lvdy_fTHlree-XRoE59H61MMenAPnCZu5jKIDYjGDr563isKzVMdUTkJ-tDiDTxEtTXairt6EKlnrvgbzImTOhK1dVFclmifFF9gO12xgs9TI8mKbE_fEKXmjaxusP5waAGF9pAIFaCBxSdCeuop9G3r00Ccgh2TT2I5V3BaODCJ8iN4JYItit1_NczkNWQW0G5nvsnLqqFJ_puiHQo8YND1kCV",
    sellerImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBFqiSFusezb3ozWjCGBndqH0EZzZclR8euyiFXXmrRQ7IByBjVuPVGPeR1P-Jj-KqtDKhpXz9_9-Kq0HMwm0-Gw9GeR3aoHZ9GvPBtv_Z3mawrtoI4JmWVRP8XGlaNGjujK6pMkwAp39ZFy6xgdFilBqQhjEet9T--qS05ZGX9RIsc2bFj1NAv5BJv8jIppcPKC0pWXYB5C5agMo_lVI0h2zStDAM9Aut2M8__aC8iB49Wiq_a-fH3h-ZhAT89eFV42qDJcECF4OWm",
    offset: true
  },
  {
    title: "90s Denim Overshirt",
    price: "$35",
    seller: "by SarahSells",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBpNO92n5LUuGQ0O4WivIuwfdkiGcPrI8YKAiqoMG_B6liVuJar-hE5_-Xe6yNuS6A0ZjgO1P1FwJFSqEVWlqYO6pq6r15_BSxq4o3fbxu65OnBai2r-9gX2MGqSFKVBIyF9OqaXpkhgCVdJIe1nbJQF5kn2zxZk_iBY5oAKVLA5JXG76AJVVQdkvH1d7-E6Gnybr0tYK27CaYgce37h1YAj3UjAax-I0DQimVabR97xsjvBPLmvlisg6bOT7MvF7B6wmptpBSa0DFO",
    sellerImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCVm0OkOzkP9cm_aGWVZl0zNIHcSrfASEVKc6b3d9bLtRmsJ66qgJ45WLIoThUPwnANeuniSazebxY8WaFpQ36L8D5482AESYN7scPDdJlc7Zd0DrTojxL0MntxrAdsXGjTNr7MeRxist8-klIIQZGz0KwE4WsP4d_ZgspJne2n2awK9-x8MSBfV-YBV6qiVwErEEzO5YkEiEsCk5sz54Lo87Kbe9gWh0xAHfzc4rwB2AoYg1Gmq51NHnrkjLtsnO2f_fquCNfIljSd",
    offset: false
  },
  {
    title: "Midnight Bake Box",
    price: "$12",
    seller: "by DormEats",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBoNQBOM6xQUKQvsWvyr9tsGP261DlMugtNt32bUVJ-jhZtThP4lECcTUuqgiw95DWPGdrC-bs_gxORwiMcSaNgGPU6odScdZhHZ5GkSu6KOBZ156kJ-l0RxVarSYrbQqcuil35ZtOlWfB6CJe-zY9tU7DqztTXLXl0O55xFeZg4TRZ2NWNk8ffDk2TfbEyKDdegqJmRLhXfnsoDzeAEAAIguqk5au2k8E3wRxVUwQeJbmP0INuTSuo-pkTNZtrTrGH7myfzQXkKrdl",
    sellerImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAIiNtp1NizPRaPZtgCP7hWxGh6T9s2lhbP13LiAymXk_s0c8UzWjyew8Yw1k5slfUUk6f2AinEw921aNlPnfSECLLG_RR2QnCFQJ-LFWNIZZXFFw44AKdI5XnX9Q3CZQY2I0eX6G6GOwLBfoIkW0wX8NDqYSWuhpwr1T81JtxS1G1dwt6s43afMNae2FYsvWDh4YI9phsOD3cwONpsIBn1tUPTJ9g-f9gc2tYtybiGeoFKhBiZOpdaPaRF2peoyZ9xMATBOXUnBVyC",
    offset: true
  }
];

const activeSellerAvatars = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuATpX83NwjA0ypkvw11iVw4bRuPPRYS6AGR16wCR3gUkq3NfvA_U0JKeyKRiVfb8qzpedkm2nujA92PzO_dBZCu3f2XXqzCLCOunNlER14x0tv1S3h3jcxlEUmMjaXp9ZKvC4CiS7znZkI-BWCFhA0be0KBETjqRCaaRe3-MAkxqK9BJhxOQrYayxA6-YMGAUo_1cU01tKOLJ-dkZsoETejbP_SksTJYMp6eIIAuSkJhWid7jn7EZjK60B8gHfNUHmRhvinFt839hpc",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAD0VdxlFVqLXgmWBfiNxMzNzW-Rg4t6E35G4vTaNAQ-zlhokMKk1NNgZlmhdvASEfh0vgVM96Bxpol1xnWdROFqXk6v_GdOwXlLLMdtwZWcijrmQVsntdAHIrH6WfZfXPR8DPzDRxNpOVamp47N001D2EIyW4m3D4AJyahk_weRfJ_A-HpCxVclHVMKGSFpPzAGjrOTBzxC61RfpRVRCMJd-5owIXKUfu3LZwV1RW1V8Xou9AsFiqzlWGDZVgA5DUXzX8HCkSYmYbd",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuANvTA23JIC66yy_DeRzMSWlTdgRulL8eJ69qHkxWPaDR6l3VJh8fnjTkZbIU7eOOUqDLs9k7eJ-RcIgwwLHjVSH1mugf-V7Ln08wYRx-jLk74tYSlXmrqoot8F1xwAhFDNOHGfrU89z_lJ4REgrE_44bLdi2oQTKNbFcC95HnRhacQnnAr1QxllsyFymxcKgfcGLLPhBRCSht_05DtfW6WCLnRlsa1_od4uiG4Udm747QKA_2DLMzJVR4X3vy0jyTJabss0yvNT7BI"
];

export default function HomePage() {
  return (
    <>
      <section className="mb-16">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="space-y-6 md:col-span-5">
            <span className="rounded-full bg-[#584db2]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#584db2]">
              The Summer Edit '24
            </span>
            <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight text-[#2c2f31] md:text-7xl">
              Curating the <span className="italic text-[#584db2]">Campus</span> Vibe.
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-[#595c5e]">
              Discover unique handmade goods, thrifted gems, and campus favorites from fellow creators.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="rounded-full bg-[linear-gradient(135deg,#584db2_0%,#9e93fe_100%)] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#584db2]/20 transition-all hover:opacity-90">
                Start Exploring
              </button>
              <button className="rounded-full bg-[#e0e3e6] px-8 py-4 text-sm font-bold text-[#2c2f31] transition-all hover:bg-[#dadde1]">
                Sell Your Stuff
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:col-span-7">
            <div className="space-y-4">
              {heroImages.slice(0, 2).map((image) => (
                <div
                  className={image.tall ? "group relative h-64 overflow-hidden rounded-2xl" : "group relative h-48 overflow-hidden rounded-2xl"}
                  key={image.label}
                >
                  <Image alt={image.alt} className="object-cover transition-transform duration-700 group-hover:scale-110" fill sizes="(max-width: 768px) 50vw, 30vw" src={image.src} />
                  <div className="absolute bottom-4 left-4 rounded-full bg-white/30 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-xl">
                    {image.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-4 pt-12">
              {heroImages.slice(2).map((image) => (
                <div
                  className={image.tall ? "group relative h-64 overflow-hidden rounded-2xl" : "group relative h-48 overflow-hidden rounded-2xl"}
                  key={image.label}
                >
                  <Image alt={image.alt} className="object-cover transition-transform duration-700 group-hover:scale-110" fill sizes="(max-width: 768px) 50vw, 30vw" src={image.src} />
                  <div className="absolute bottom-4 left-4 rounded-full bg-white/30 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-xl">
                    {image.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="no-scrollbar mb-16 overflow-x-auto py-4">
        <div className="flex items-center gap-4">
          <span className="whitespace-nowrap pr-4 text-sm font-bold text-[#75777a]">BROWSE BY</span>
          {categoryChips.map((chip, index) => (
            <button
              className={
                index === 0
                  ? "rounded-full bg-[#584db2] px-6 py-3 text-sm font-bold text-[#f5f0ff] shadow-md"
                  : "rounded-full border border-white/40 bg-white/60 px-6 py-3 text-sm font-bold text-[#2c2f31] backdrop-blur-md transition-all hover:bg-white"
              }
              key={chip}
            >
              {chip}
            </button>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Featured Drops</h2>
            <p className="text-[#595c5e]">Handpicked items trending across campus.</p>
          </div>
          <a className="group flex items-center gap-1 text-sm font-bold text-[#584db2]" href="#">
            View all
            <AppIcon className="transition-transform group-hover:translate-x-1" name="arrow_forward" />
          </a>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDrops.map((item) => (
            <div className={item.offset ? "group cursor-pointer lg:mt-8" : "group cursor-pointer"} key={item.title}>
              <div className="rounded-2xl bg-white p-2 transition-transform duration-500 group-hover:-translate-y-2">
                <div className="mb-6 aspect-[4/5] overflow-hidden rounded-xl bg-[#eff1f4]">
                  <div className="relative h-full w-full">
                    <Image alt={item.title} className="object-cover transition-transform duration-700 group-hover:scale-105" fill sizes="(max-width: 768px) 100vw, 25vw" src={item.image} />
                  </div>
                </div>
                <div className="px-4 pb-4">
                  <div className="mb-2 flex items-start justify-between">
                    <h3 className="text-lg font-bold transition-colors group-hover:text-[#584db2]">{item.title}</h3>
                    <span className="text-lg font-bold text-[#584db2]">{item.price}</span>
                  </div>
                  <div className="mb-4 flex items-center gap-2">
                    <div className="relative h-6 w-6 overflow-hidden rounded-full">
                      <Image alt={item.seller} className="object-cover" fill sizes="24px" src={item.sellerImage} />
                    </div>
                    <span className="text-xs font-medium text-[#595c5e]">{item.seller}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-24">
        <h2 className="mb-8 text-3xl font-bold tracking-tight">Community Spotlight</h2>
        <div className="grid auto-rows-[250px] grid-cols-1 gap-6 md:grid-cols-3">
          <div className="group relative overflow-hidden rounded-2xl bg-[#584db2] md:col-span-2 md:row-span-2">
            <Image
              alt="warm inviting boutique shop interior with soft lighting and neatly arranged clothing racks in an ethereal aesthetic"
              className="absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-overlay transition-transform duration-[2s] group-hover:scale-110"
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXujF3vQbSzmj8ApzPOFLmgMIh9_LLW1EPQeZq9gUbWdFLKJs7KObJo9z3neahO_KekkbW36NQNMBPxrWEzyZ6s4SGn2JKyit6ao0rGknnHI4mPU3Mmx-d-gC3jHWrDIrqFvq6qRt9aZ3_a-D7aPJKOef9j1vf4CW2ahJiC6R3EB_YzX2KgQvKmb875iX6nbFZlEDenwu1AXfUHvYVzK84zjbavDyPoNGgZ4Y6qqLCsevAadX78SVupX1coHSf4gO1ca8lSedE9vMN"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#584db2]/90 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#f5f0ff]">Shop of the Month</span>
              <h3 className="mb-4 text-4xl font-extrabold text-[#f5f0ff]">The Vintage Archive</h3>
              <p className="mb-6 max-w-md text-[#f5f0ff]/80">
                Specializing in curated 90s sportswear and rare accessories. New drop every Friday at 4 PM.
              </p>
              <button className="rounded-full bg-white px-6 py-3 text-sm font-bold text-[#584db2] transition-all hover:bg-[#f5f0ff]">
                Visit Store
              </button>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-[#dbc9ff] p-8">
            <div className="flex items-start justify-between">
              <AppIcon className="h-8 w-8 text-[#6847af]" name="rocket_launch" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#6847af]">Trending Now</span>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-[#543199]">+2.4k</div>
              <div className="text-sm font-medium text-[#543199]/70">New items listed today</div>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-white/50 bg-[#dadde1]/40 p-8 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {activeSellerAvatars.map((avatar) => (
                  <div className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-white" key={avatar}>
                    <Image alt="avatar of student user" className="object-cover" fill sizes="32px" src={avatar} />
                  </div>
                ))}
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#595c5e]">Active Sellers</span>
            </div>
            <div className="leading-tight text-[#2c2f31]">
              <span className="block text-2xl font-extrabold">Join 500+</span>
              <span className="text-sm font-medium">Student creators earning on the marketplace</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#eff1f4] p-12 text-center">
          <div className="relative z-10 mx-auto max-w-xl space-y-6">
            <h2 className="text-3xl font-bold">Never miss a drop.</h2>
            <p className="text-[#595c5e]">
              Join our curated mailing list to get first access to exclusive campus drops and creator highlights.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                className="flex-1 rounded-full border-none bg-white px-6 py-4 text-sm shadow-[0_0_0_1px_rgba(88,77,178,0.08)] focus:outline-none focus:ring-2 focus:ring-[#584db2]/20"
                placeholder="yourname@campus.edu"
                type="email"
              />
              <button className="rounded-full bg-[linear-gradient(135deg,#584db2_0%,#9e93fe_100%)] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#584db2]/10">
                Subscribe
              </button>
            </div>
          </div>
          <div className="absolute -left-12 -top-12 h-64 w-64 rounded-full bg-[#584db2]/5 blur-3xl" />
          <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-[#6847af]/5 blur-3xl" />
        </div>
      </section>
    </>
  );
}
