import Image from "next/image";
import Link from "next/link";

import { AppIcon } from "@/components/layout/icon";
import { APP_ROUTES } from "@/config/routes";

const recentOrders = [
  {
    title: "Mechanical Keyboard V3",
    meta: "Order #99283 • 2 mins ago",
    price: "PKR 8,500",
    status: "New",
    statusClass: "bg-indigo-50 text-[#584db2]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD-5HjHo3BA6PJ4mGCixYkFQkQYqnLj25HcOedzTI27JC8QnhLIWbQg27ivDPsdCvhcGJeBVNHTBFE5JhGJkgvVZ21sFWtvA6znJkVjvJK7_2VvGbrHa44-xUYclWL01xyjnAAhJaCdrqGRccQtG4n00KVrAq1GYMG-5HVejn0-Q6sd5do3DuLmiTeNFFVh7oqB7TTj2YkapFIjgHLf_LTYOY5tN4EZ4m3DoGeG8pCoyAUOeEyGqScAmWeYMlaxrCDAf2dqkXFkvGZM"
  },
  {
    title: "Ceramic Studio Mug",
    meta: "Order #99275 • 1 hour ago",
    price: "PKR 1,200",
    status: "Confirmed",
    statusClass: "bg-blue-50 text-blue-600",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCao9c4jRQb0XgQ-9UXubCIoHyTlvM6fgw6yCvzvFEuk04In5SJ7HHaCxCk-59Yy-54FW4ZBLZ7Dex8ZMT11ZYcMLTElImZPciL7gIHFX-KNgLb7k6BRWe-1-FiVsGurbQ6k8XL2IoQ5mijq9GTelfPB6niaJrjzaLkk2LiZzwoSvqN6DRrWhwtvW6dinzG7f_b0iQ-pmwJUHe1aUWuY5LSyy7CW2wrIARj8PKxsdinzbrJuI5q1rJlcCOWL2TvFxNIcNHEuRjOfYFN"
  },
  {
    title: "Wireless Audio Pro",
    meta: "Order #99261 • 5 hours ago",
    price: "PKR 15,900",
    status: "Delivered",
    statusClass: "bg-emerald-50 text-emerald-600",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAJDL9JBrYQ8lOA_pIYv_r-AsvjlCXClDhPBFcvzgmPz81VgFxcUkDUBgaiASH1x19MnGoUQCBk65QYHjEuONLrHBX0dxSHKxaun8IIsqw7LdtyyRNxX1wS6eIUxWJzzmoER2vFD6HHNVOSV0TOTzem6richkR3fmkjpJsgISeWeovUoImKM_ubsL465czAXDNO8iVUeG1CN5m6VAWsKZZc-EQ_bcq3jLl7bXULcxSwLUL5otdnT0vmdeUUrmdjRqgsOyaYXgh1UwFd"
  }
];

const products = [
  {
    title: "Modern Desk Lamp",
    stock: "42 in stock",
    price: "PKR 4,500",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDNaWqVRvRrppyTPF5HtRHMjryRvQ-C7TyAQdjNIvCkupIk8jDkqdRD6f-yKhw-fUeZ7ensT4fLghwoOVLA9BIZEmVRAHt02ZnJy2ROIVVQXeTWzVh8ZlsF2dy2MEop31D0w-va7GWlGmHXs7s82prZqKwJAVE1AIcVTrNSSSVg5Xu3GEsG38hpF_5MUUbdoNWu_rbSNH4LxRu9A1kYwnJtS6MZXAFJOR2-4YedQkdb7TJ0ISb0_Vj5TdlogkYOgtgaYKJ_dTJ5GInI"
  },
  {
    title: "Linen Journal Set",
    stock: "15 in stock",
    price: "PKR 2,200",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAjOzBv5ePqxK4Rgck-auE41tUy38tlphHxsxALFWt7XY_kPQu2ZBxRzzLYP9dsdO6uqCFklmPFlF16G-tknhN8InqCK7QTTLde0p0zIPfZXUq9W3vZmUMoElMbWISM0lDbh7-DHdvPAmHSiXTApaA6KTagiHT_cswZOtmH8bUyAOKPYnAzzm80iaCEGq_mzePa-KBxxjJ-mgioc5m92yv0Mm7rdDnDT6VrE5-g_YNimQijdsFB5RRNdWb_iOzA65j8gY9j98GCjMNc"
  }
];

export default function SellerDashboardPage() {
  return (
    <div className="min-h-screen bg-[#f5f6f9] text-[#2c2f31]">
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between bg-white/70 px-8 py-4 shadow-[0_8px_30px_rgb(88,77,178,0.05)] backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Image
            alt="NUST Market Logo"
            className="h-10 w-10 rounded-full object-cover"
            height={40}
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUJZd5MMzJEKvgqhc2pAvFiMtdmpL-LbvZ8BIsfsl79520a_Ivk5QJr6hioQyBkMsczTjoGhUdSjlmVkc2q54j0yV_SE4kjkPKywEGO-PhQvF1kryLEhmN4QfT1Tbd_PGOpRRA02iN1WQI1Wqa07NHcVwJpA9tCLl3x4B_BVMu1mTHfft8uAYExMiNoR_42-yQUfT00dkDQvq-blR9QbYP9adkTfkK1sq-eaWiJ5_Q1rlWC_O30jo1Tma6Sa2AC4Ul_D1OooaprKXU"
            width={40}
          />
          <span className="text-2xl font-bold tracking-tight text-indigo-700">NUST Market</span>
        </div>
        <div className="mx-12 hidden max-w-xl flex-1 md:flex">
          <div className="relative w-full">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#75777a]">
              <AppIcon name="search" />
            </span>
            <input
              className="w-full rounded-md bg-[#dadde1]/40 py-3 pl-12 pr-4 transition-all focus:bg-white focus:ring-2 focus:ring-[#584db2]/20"
              placeholder="Search orders or products..."
              type="text"
            />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button className="relative text-slate-600 transition-colors hover:text-indigo-500" type="button">
            <AppIcon name="shopping_cart" />
            <span className="absolute -right-1 -top-1 rounded-full bg-[#584db2] px-1.5 py-0.5 text-[10px] font-bold text-white">3</span>
          </button>
          <button className="text-slate-600 transition-colors hover:text-indigo-500" type="button">
            <AppIcon name="account_circle" />
          </button>
        </div>
      </nav>

      <aside className="fixed left-0 top-0 hidden h-screen w-64 flex-col gap-2 border-r border-slate-200/50 bg-slate-50 p-4 pt-20 md:flex">
        <div className="px-4 py-6">
          <h2 className="text-xl font-extrabold text-indigo-700">Seller Hub</h2>
          <p className="text-xs font-semibold text-slate-500">Manage your store</p>
        </div>
        <nav className="space-y-2">
          <Link className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 font-semibold text-indigo-600 shadow-sm" href={APP_ROUTES.sellerDashboard}>
            <AppIcon name="dashboard" />
            <span>Dashboard</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 font-semibold text-slate-500 transition-transform duration-200 hover:translate-x-1 hover:bg-slate-100" href={APP_ROUTES.sellerProducts}>
            <AppIcon name="inventory_2" />
            <span>Products</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 font-semibold text-slate-500 transition-transform duration-200 hover:translate-x-1 hover:bg-slate-100" href={APP_ROUTES.sellerOrders}>
            <AppIcon name="shopping_bag" />
            <span>Orders</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 font-semibold text-slate-500 transition-transform duration-200 hover:translate-x-1 hover:bg-slate-100" href={APP_ROUTES.sellerStoreCustomize}>
            <AppIcon name="palette" />
            <span>Store Customization</span>
          </Link>
          <Link className="flex items-center gap-3 px-4 py-3 font-semibold text-slate-500 transition-transform duration-200 hover:translate-x-1 hover:bg-slate-100" href={APP_ROUTES.sellerSettings}>
            <AppIcon name="settings" />
            <span>Settings</span>
          </Link>
        </nav>
        <div className="mt-auto rounded-lg bg-indigo-50 p-4">
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-indigo-600">Store Status</p>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-slate-700">Online &amp; Accepting Orders</span>
          </div>
        </div>
      </aside>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-24 md:ml-64 md:px-8">
        <header className="mb-10">
          <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-[#2c2f31]">Welcome back, Sarah</h1>
          <p className="text-lg text-[#595c5e]">Your store is performing 12% better than last week.</p>
        </header>

        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-lg bg-white p-8 shadow-sm md:col-span-2">
            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#584db2]">Total Earnings</span>
              <h3 className="mb-2 mt-4 text-5xl font-extrabold">PKR 42,850</h3>
              <div className="flex items-center gap-1 font-bold text-emerald-600">
                <AppIcon className="h-4 w-4" name="trending_up" />
                <span>+15.3%</span>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-[#584db2]/5 transition-transform duration-500 group-hover:scale-110" />
          </div>
          <div className="flex flex-col justify-between rounded-lg bg-white p-8 shadow-sm">
            <AppIcon className="mb-4 h-8 w-8 text-[#584db2]" name="pending_actions" />
            <div>
              <h3 className="text-3xl font-extrabold">12</h3>
              <p className="font-medium text-[#595c5e]">New Orders</p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-lg bg-white p-8 shadow-sm">
            <AppIcon className="mb-4 h-8 w-8 text-[#584db2]" name="star_rate" />
            <div>
              <h3 className="text-3xl font-extrabold">4.9</h3>
              <p className="font-medium text-[#595c5e]">Store Rating</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="mb-4 flex items-end justify-between">
              <h2 className="text-2xl font-extrabold tracking-tight">Recent Orders</h2>
              <a className="text-sm font-bold text-[#584db2] hover:underline" href="#">
                View All
              </a>
            </div>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div className="group flex items-center justify-between rounded-lg bg-white p-6 transition-shadow hover:shadow-md" key={order.title}>
                  <div className="flex items-center gap-6">
                    <div className="h-16 w-16 overflow-hidden rounded-md bg-[#e6e8ec]">
                      <Image alt={order.title} className="h-full w-full object-cover" height={64} src={order.image} width={64} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold">{order.title}</h4>
                      <p className="text-sm text-[#595c5e]">{order.meta}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <span className="text-lg font-bold">{order.price}</span>
                    <span className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${order.statusClass}`}>{order.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="mb-4 flex items-end justify-between">
              <h2 className="text-2xl font-extrabold tracking-tight">Your Products</h2>
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#584db2] text-white transition-transform hover:scale-105" type="button">
                <AppIcon name="add" />
              </button>
            </div>
            <div className="space-y-4">
              {products.map((product) => (
                <div className="group flex gap-4 rounded-lg bg-[#eff1f4] p-4" key={product.title}>
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md">
                    <Image alt={product.title} className="h-full w-full object-cover" height={96} src={product.image} width={96} />
                  </div>
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div>
                      <h5 className="font-bold text-[#2c2f31]">{product.title}</h5>
                      <p className="text-xs text-[#595c5e]">{product.stock}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-[#584db2]">{product.price}</span>
                      <div className="flex gap-2">
                        <button className="rounded-full bg-white p-2 text-slate-400 transition-colors hover:text-[#584db2]" type="button">
                          <AppIcon className="h-4 w-4" name="edit" />
                        </button>
                        <button className="rounded-full bg-white p-2 text-slate-400 transition-colors hover:text-[#b41340]" type="button">
                          <AppIcon className="h-4 w-4" name="delete" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full rounded-lg bg-gradient-to-br from-[#584db2] to-[#9e93fe] py-4 font-bold text-white shadow-lg shadow-[#584db2]/20 transition-all hover:scale-[1.02] active:scale-95" type="button">
              Generate Monthly Report
            </button>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t border-slate-100 bg-white/80 px-4 pb-6 pt-3 backdrop-blur-lg md:hidden">
        <Link className="flex flex-col items-center justify-center rounded-2xl bg-indigo-50 px-5 py-2 text-indigo-700" href={APP_ROUTES.sellerDashboard}>
          <AppIcon name="home" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
        </Link>
        <Link className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" href={APP_ROUTES.sellerProducts}>
          <AppIcon name="search" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Search</span>
        </Link>
        <Link className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" href={APP_ROUTES.sellerOrders}>
          <AppIcon name="receipt_long" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Orders</span>
        </Link>
        <Link className="flex flex-col items-center justify-center px-5 py-2 text-slate-400" href={APP_ROUTES.account}>
          <AppIcon name="person" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
        </Link>
      </nav>
    </div>
  );
}
