import Image from "next/image";
import Link from "next/link";

import { AppIcon } from "@/components/layout/icon";
import { APP_ROUTES } from "@/config/routes";

export default function SellerStorePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-[#f5f6f9] px-6 py-16 text-[#2c2f31]">
      <div className="pointer-events-none absolute left-[-10%] top-[-10%] h-[40rem] w-[40rem] rounded-full bg-[#584db2]/5 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-[-5%] right-[-5%] h-[30rem] w-[30rem] rounded-full bg-[#dbc9ff]/20 blur-[80px]" />

      <div className="mb-12 flex flex-col items-center">
        <Image
          alt="NUST Market Logo"
          className="mb-4 h-14 w-auto"
          height={56}
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCb6b_Gb-YpJZnb5alY3Zjg8nQUO7C15Alh9WIQK3FT3NdYF-pMuWLUNWaBHWkWYYDqUDTErFpCXUyWY0roRKEvOYn7GXHCsTTze7OVSYsQx6DzMcCI7jHSeGhsWwi6k7KPS5g5NO8eJ5LU5r1AIfTIJCJlE7lqtNFHik6qwkwklfgTnYxGBnE6sXncYTtSzkLZkDYeNDbci-izRHySMSNx41sfobRAvLjqDhte7poON3s-OQ4veeJyH3h09GbhU0o6nQjyfJnUCsk"
          width={112}
        />
        <span className="text-2xl font-extrabold uppercase tracking-tight text-[#584db2]">NUST Market</span>
      </div>

      <div className="mb-12 max-w-2xl text-center">
        <h1 className="mb-6 text-5xl font-extrabold leading-none tracking-tighter text-[#2c2f31] md:text-7xl">
          Your shop is <span className="italic text-[#584db2]">live!</span>
        </h1>
        <p className="mx-auto max-w-lg text-lg font-medium leading-relaxed text-[#595c5e] md:text-xl">
          The curation begins. Your store is now visible to the entire community. Time to make your mark.
        </p>
      </div>

      <div className="mb-16 grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-12">
        <div className="rounded-lg bg-white p-3 shadow-[0_40px_60px_rgba(88,77,178,0.06)] md:col-span-8">
          <div className="relative h-64 w-full overflow-hidden rounded-md bg-[#e6e8ec] md:h-80">
            <Image
              alt="Store Banner Preview"
              className="h-full w-full object-cover"
              height={320}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoRjffW1ZmVAJ5PlP-bLir_pRAFLKIRdPcF6eNhW07jVzQHZjFB5nv9cjtOe5Km5uri9pPolNTxoqUpXr96-ajThDupc4bZHDr2nKWqgoIrRIdsEscaJXAZp_uMjEw6X2y48eJP05iDQAfcvzu3gDHeMY4tTXNleFwixoCC00LTTIx4-ENpKB4bhvOskRpI-C_vJNNKGnKKtQSV6_OkX4CXyNMWtmcSwCcnOB5LkTuxOMfaa-nrh6o7fAl2hDOYC9NYh5abPeaRfVe"
              width={960}
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/40 to-transparent p-8">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-white">
                    <Image
                      alt="Seller Portrait"
                      className="h-full w-full object-cover"
                      height={48}
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1yiuVx03E6YITHUwREhF6v6kENfvq8m0uhgHwjftYW-MyflMf25w_gmC9bJc32nq9bVyptUPbOFDQT2SRhKH37At-qW4R5X7MvqC7aBeUBU4y2Slpa96yM2GgVXd1LXNsgQjojN3LxQfbiMS1gTuoUr_rIT1uTMDN42OArz3kOWiJHLv3ivN2JwiuAZqrjuTLsDsYJI-wLLwRMObiA4Qzaoa16VRk3ok0MDa4-JslIMi1lh1lQy4l5vo4XKNHvf4iMBqKd8Q-SzTY"
                      width={48}
                    />
                  </div>
                  <span className="text-xl font-bold text-white">The Curated Loft</span>
                </div>
                <div className="flex gap-2">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">Vintage</span>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">Streetwear</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 md:col-span-4">
          <div className="flex h-full flex-col justify-center rounded-lg bg-[#eff1f4] p-8">
            <span className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#584db2]">Store Status</span>
            <div className="mb-6 flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]" />
              <span className="text-lg font-bold tracking-tight text-[#2c2f31]">Active &amp; Discoverable</span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#abadb0]/10 py-3">
                <span className="text-sm text-[#595c5e]">Listing Slots</span>
                <span className="font-bold text-[#2c2f31]">Unlimited</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-sm text-[#595c5e]">Commission Rate</span>
                <span className="font-bold text-[#2c2f31]">2.5%</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-lg border border-white/40 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#584db2_0%,#9e93fe_100%)] text-white">
              <AppIcon name="auto_awesome" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#2c2f31]">Pro Tip</p>
              <p className="text-[11px] text-[#595c5e]">Add 3 items to boost visibility!</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full max-w-md flex-col gap-4 sm:flex-row">
        <Link className="group flex flex-1 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#584db2_0%,#9e93fe_100%)] px-8 py-5 font-bold text-white shadow-lg shadow-[#584db2]/20 transition-all active:scale-95" href={APP_ROUTES.sellerDashboard}>
          <span className="text-sm">Go to Dashboard</span>
          <AppIcon className="transition-transform group-hover:translate-x-1" name="arrow_forward" />
        </Link>
        <Link className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#e0e3e6] px-8 py-5 font-bold text-[#2c2f31] transition-all active:scale-95" href={APP_ROUTES.sellerProducts}>
          <AppIcon name="add_circle" />
          <span className="text-sm">Add First Product</span>
        </Link>
      </div>

      <footer className="mt-20 text-[10px] font-bold uppercase tracking-[0.3em] text-[#595c5e]/40">Curated with love by NUST Market © 2024</footer>

      <div className="fixed left-[15%] top-20 h-3 w-3 rotate-45 rounded-full bg-[#9a366b] opacity-20" />
      <div className="fixed bottom-40 left-[10%] h-4 w-4 -rotate-12 rounded-sm bg-[#9e93fe] opacity-20" />
      <div className="fixed right-[12%] top-40 h-2 w-2 rounded-full bg-[#6847af] opacity-30" />
      <div className="fixed bottom-20 right-[20%] h-5 w-5 rounded-full border-2 border-[#584db2] opacity-10" />
    </main>
  );
}
