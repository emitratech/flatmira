import {
  Search,
  Bell,
  UserPlus,
  ChevronDown,
  LayoutGrid,
  List,
  MoreVertical,
  Phone,
  Calendar
} from "lucide-react";

export default function TenantsPage() {
  const tenants = [
    {
      id: "1",
      name: "Sarah Jenkins",
      flat: "Flat 402, Oakwood",
      phone: "+1 (555) 123-4567",
      leaseEnds: "Oct 2024",
      status: "ACTIVE",
      paymentStatus: "OVERDUE",
      image: "https://i.pravatar.cc/150?img=1"
    },
    {
      id: "2",
      name: "Michael Rodriguez",
      flat: "Flat 105, Pine Crest",
      phone: "+1 (555) 987-6543",
      leaseEnds: "Next Month",
      status: "ACTIVE",
      paymentStatus: "KYC PENDING",
      initials: "MR"
    }
  ];

  return (
    <div className="flex flex-col gap-8 h-full bg-[#faf9f6]">
      {/* Top Navigation Bar */}
      <header className="flex justify-between items-center py-2 border-b border-[#dedbd6]">
        <div className="relative w-[400px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7b7b78]" />
          <input
            type="text"
            placeholder="Search tenants, flats..."
            className="w-full bg-[#f4f4f4] border-none rounded-[6px] pl-10 pr-4 py-2.5 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#4338CA]/20"
          />
        </div>
        <div className="flex items-center gap-6">
          <div className="relative cursor-pointer">
            <Bell className="w-5 h-5 text-[#52525b]" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#dc2626] rounded-full border-2 border-[#faf9f6]"></div>
          </div>
          <button className="text-[#4338CA] font-medium text-[15px] hover:text-[#3730A3] transition-colors">
            Add Property
          </button>
          <button className="bg-[#4338CA] text-white px-5 py-2.5 rounded-[4px] font-medium text-[15px] hover:bg-[#3730A3] transition-transform hover:scale-105 active:scale-95">
            Add Tenant
          </button>
          <div className="w-9 h-9 rounded-full bg-[#ffedd5] flex items-center justify-center overflow-hidden border border-[#dedbd6] cursor-pointer">
            <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix" alt="User avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      {/* Page Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-[40px] font-bold text-[#111111] leading-[1.00] tracking-[-1.2px]">Tenant Directory</h1>
          <p className="text-[#52525b] text-[16px] mt-3">Manage residents, view lease details, and monitor payment status.</p>
        </div>
        <button className="bg-[#4338CA] text-white px-5 py-2.5 rounded-[4px] font-medium text-[15px] flex items-center gap-2 hover:bg-[#3730A3] transition-transform hover:scale-105 active:scale-95">
          <UserPlus className="w-5 h-5" />
          Onboard New Tenant
        </button>
      </div>

      {/* Filters & Controls */}
      <div className="bg-white border border-[#dedbd6] rounded-[8px] p-2 flex justify-between items-center">
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-[#f4f4f4] px-4 py-2 rounded-[4px] text-[15px] font-medium text-[#111111] hover:bg-[#ebebeb] transition-colors">
            All Statuses
            <ChevronDown className="w-4 h-4 text-[#7b7b78]" />
          </button>
          <button className="flex items-center gap-2 bg-[#f4f4f4] px-4 py-2 rounded-[4px] text-[15px] font-medium text-[#111111] hover:bg-[#ebebeb] transition-colors">
            Building
            <ChevronDown className="w-4 h-4 text-[#7b7b78]" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[#7b7b78] text-[15px]">Showing 42 Tenants</span>
          <div className="flex bg-[#f4f4f4] rounded-[6px] p-1 border border-[#dedbd6]">
            <button className="p-1.5 bg-white rounded-[4px] shadow-sm text-[#4338CA]">
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button className="p-1.5 text-[#7b7b78] hover:text-[#111111] rounded-[4px]">
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Tenant Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tenants.map((tenant) => (
          <div key={tenant.id} className="bg-white border border-[#dedbd6] rounded-[8px] p-6 hover:border-[#4338CA] transition-colors cursor-pointer group flex flex-col">
            <div className="flex justify-between items-start mb-5">
              <div className="flex gap-4 items-center">
                {tenant.image ? (
                  <img src={tenant.image} alt={tenant.name} className="w-12 h-12 rounded-full object-cover border border-[#dedbd6]" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#EEF2FF] text-[#4338CA] flex items-center justify-center font-bold text-[18px] border border-[#c7d2fe]">
                    {tenant.initials}
                  </div>
                )}
                <div>
                  <h3 className="text-[20px] font-semibold text-[#111111] leading-[1.00] tracking-[-0.4px] mb-1">{tenant.name}</h3>
                  <p className="text-[14px] text-[#7b7b78]">{tenant.flat}</p>
                </div>
              </div>
              <button className="text-[#a1a1aa] hover:text-[#111111] p-1 rounded-full hover:bg-[#f4f4f4] transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 mb-6 flex-1">
              <div className="flex items-center gap-3 text-[14px] text-[#52525b]">
                <Phone className="w-4 h-4 text-[#a1a1aa]" />
                {tenant.phone}
              </div>
              <div className="flex items-center gap-3 text-[14px] text-[#52525b]">
                <Calendar className="w-4 h-4 text-[#a1a1aa]" />
                {tenant.leaseEnds.startsWith('Lease') ? tenant.leaseEnds : `Lease ends: ${tenant.leaseEnds}`}
              </div>
            </div>

            <div className="flex gap-2 pt-5 border-t border-[#f4f4f4]">
              <span className="badge badge-paid bg-[#dcfce7] text-[#16a34a] px-2.5 py-1 rounded-[100px] text-[11px] font-semibold tracking-wider font-mono">
                {tenant.status}
              </span>
              <span className={`badge px-2.5 py-1 rounded-[100px] text-[11px] font-semibold tracking-wider font-mono ${
                tenant.paymentStatus === 'OVERDUE'
                  ? 'bg-[#fee2e2] text-[#dc2626]'
                  : 'bg-[#fef9c3] text-[#854d0e]'
              }`}>
                {tenant.paymentStatus}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
