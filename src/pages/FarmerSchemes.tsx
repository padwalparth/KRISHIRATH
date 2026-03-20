import React, { useState } from "react";
import { Header } from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, BookOpen, CheckCircle2, Factory, FileText, Info, IndianRupee, Tractor, XCircle, Search, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const SCHEMES = [
  {
    id: 1,
    name: "SMAM (Sub-Mission on Agricultural Mechanization)",
    desc: "Provides financial assistance to farmers for purchasing agricultural machinery and equipment.",
    eligibility: "All farmers, special provisions for SC/ST, women, and small/marginal farmers.",
    benefit: "Up to 40-50% subsidy on equipment costs.",
    relevant: true,
    url: "https://farmech.dac.gov.in/"
  },
  {
    id: 2,
    name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    desc: "Provides income support to all landholding farmer families.",
    eligibility: "All landholding farmers subject to certain exclusion criteria.",
    benefit: "₹6,000 per year in three equal installments.",
    relevant: false,
    url: "https://pmkisan.gov.in/"
  },
  {
    id: 3,
    name: "KCC (Kisan Credit Card)",
    desc: "Provides timely and adequate credit to farmers for agricultural needs.",
    eligibility: "All farmers, tenant farmers, sharecroppers.",
    benefit: "Low-interest loans (up to ₹3 lakh at 4% with prompt repayment).",
    relevant: true,
    url: "https://www.myscheme.gov.in/schemes/kcc"
  },
  {
    id: 4,
    name: "PMFBY (Pradhan Mantri Fasal Bima Yojana)",
    desc: "Insurance cover against crop failure due to natural calamities.",
    eligibility: "All farmers growing notified crops in notified areas.",
    benefit: "Comprehensive risk cover from pre-sowing to post-harvest.",
    relevant: false,
    url: "https://pmfby.gov.in/"
  },
  {
    id: 5,
    name: "Agriculture Infrastructure Fund (AIF)",
    desc: "Financing for post-harvest management infrastructure and community farming assets.",
    eligibility: "FPOs, PACS, aggregators, startups, agricultural entrepreneurs.",
    benefit: "3% interest subvention and credit guarantee.",
    relevant: true,
    url: "https://agriinfra.dac.gov.in/"
  },
  {
    id: 6,
    name: "PMKSY (Pradhan Mantri Krishi Sinchayee Yojana)",
    desc: "Aims to improve poor water use efficiency through micro-irrigation.",
    eligibility: "Farmers with arable land.",
    benefit: "Subsidies for drip and sprinkler irrigation systems.",
    relevant: true,
    url: "https://pmksy.gov.in/"
  },
  {
    id: 7,
    name: "e-NAM (National Agriculture Market)",
    desc: "A pan-India electronic trading portal networking APMC mandis.",
    eligibility: "Farmers, traders, FPOs.",
    benefit: "Better price discovery and online trading facilities.",
    relevant: false,
    url: "https://enam.gov.in/"
  },
  {
    id: 8,
    name: "PKVY (Paramparagat Krishi Vikas Yojana)",
    desc: "Promotes organic farming through cluster approach.",
    eligibility: "Farmers forming groups/clusters.",
    benefit: "₹50,000 per hectare for 3 years.",
    relevant: false,
    url: "https://pgsindia-ncof.dac.gov.in/pkvy/"
  },
  {
    id: 9,
    name: "RKVY-RAFTAAR",
    desc: "Rejuvenating agriculture sector through autonomy to states.",
    eligibility: "Agri-entrepreneurs, FPOs, State governments.",
    benefit: "Grants and infrastructure support.",
    relevant: false,
    url: "https://rkvy.nic.in/"
  },
  {
    id: 10,
    name: "NMSA (National Mission for Sustainable Agriculture)",
    desc: "Promoting sustainable agriculture practices based on climate conditions.",
    eligibility: "All farmers.",
    benefit: "Support for integrated farming, soil health testing.",
    relevant: false,
    url: "https://nmsa.dac.gov.in/"
  },
  {
    id: 11,
    name: "MIDH (Mission for Integrated Development of Horticulture)",
    desc: "Promoting holistic growth of the horticulture sector.",
    eligibility: "Horticulture farmers.",
    benefit: "Financial assistance for seeds, greenhouses, and post-harvest.",
    relevant: true,
    url: "https://midh.gov.in/"
  },
  {
    id: 12,
    name: "FPO Scheme (10,000 FPOs)",
    desc: "Formation and promotion of Farmer Producer Organizations.",
    eligibility: "Groups of farmers.",
    benefit: "Up to ₹18 lakh financial support per FPO.",
    relevant: true,
    url: "https://sfacindia.com/"
  },
  {
    id: 13,
    name: "Soil Health Card Scheme",
    desc: "Provides crop-wise recommendations of nutrients required for farms.",
    eligibility: "All farmers.",
    benefit: "Free soil health testing and customized report.",
    relevant: false,
    url: "https://soilhealth.dac.gov.in/"
  },
  {
    id: 14,
    name: "NFSM (National Food Security Mission)",
    desc: "Increasing production of rice, wheat, pulses, and coarse cereals.",
    eligibility: "Farmers in identified districts.",
    benefit: "Subsidies on seeds, farm machinery, and micro-nutrients.",
    relevant: true,
    url: "https://www.nfsm.gov.in/"
  },
  {
    id: 15,
    name: "NMOOP (National Mission on Oilseeds and Oil Palm)",
    desc: "Expanding the area of oilseeds cultivation.",
    eligibility: "Farmers in potential states.",
    benefit: "Seed distribution, processing units support.",
    relevant: false,
    url: "https://nmoop.gov.in/"
  },
  {
    id: 16,
    name: "MUDRA Yojana (Agri-Allied)",
    desc: "Loans for allied agricultural activities like dairy, poultry, beekeeping.",
    eligibility: "Small agri-entrepreneurs.",
    benefit: "Collateral-free loans up to ₹10 lakh.",
    relevant: true,
    url: "https://www.mudra.org.in/"
  },
  {
    id: 17,
    name: "PM-KUSUM",
    desc: "Scheme for farmers for installation of solar pumps and grid-connected power plants.",
    eligibility: "Individual farmers, groups, co-operatives.",
    benefit: "60% subsidy and 30% loan on solar pumps.",
    relevant: true,
    url: "https://pmkusum.mnre.gov.in/"
  },
  {
    id: 18,
    name: "National Bamboo Mission (NBM)",
    desc: "Increase area under bamboo plantation.",
    eligibility: "Farmers, artisans.",
    benefit: "Subsidy on planting material and product development.",
    relevant: false,
    url: "https://nbm.nic.in/"
  },
  {
    id: 19,
    name: "Gobar-Dhan Scheme",
    desc: "Managing cattle dung and converting it to biogas and compost.",
    eligibility: "Villages, farmer groups.",
    benefit: "Technical and financial support for Biogas plants.",
    relevant: false,
    url: "https://sbm.gov.in/gbd/"
  },
  {
    id: 20,
    name: "PM-AASHA",
    desc: "Ensuring remunerative prices to farmers for their produce.",
    eligibility: "Farmers producing notified pulses, oilseeds.",
    benefit: "Procurement at Minimum Support Price (MSP).",
    relevant: false,
    url: "https://pib.gov.in/"
  }
];

const FarmerSchemes = () => {
  const [search, setSearch] = useState("");

  const filteredSchemes = SCHEMES.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-slate-900 border-b border-primary/20 p-8 pt-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1628352615598-c1a74d2269a9?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        
        <div className="max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between">
          <div className="max-w-xl">
            <Badge className="bg-primary/20 text-emerald-400 mb-4 hover:bg-primary/30 py-1.5 px-4 rounded-full border border-primary/40 font-bold">
              Government Support & Intelligence
            </Badge>
            <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Agricultural Reality &<br/>Government Schemes</h1>
            <p className="text-slate-300 font-medium text-lg">
              Explore the challenges faced by our farming community in equipment access, and discover 20 Government frameworks designed to provide relief.
            </p>
          </div>
          <div className="bg-slate-800/80 backdrop-blur-md p-6 rounded-3xl border border-slate-700 max-w-sm">
             <div className="flex items-start gap-4 mb-4">
                <AlertTriangle className="text-amber-400 h-8 w-8 shrink-0" />
                <div>
                   <h3 className="font-black text-white text-lg leading-tight">85% of Indian Farmers</h3>
                   <p className="text-xs text-slate-400">are categorised as small or marginal (&lt; 2 Ha land).</p>
                </div>
             </div>
             <p className="text-sm font-medium text-slate-300">
               These structural realities make outright purchase of heavy machinery economically unviable.
             </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-12">
        
        {/* Section 1: The Problem Faced */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-10 w-10 bg-red-100 rounded-xl flex items-center justify-center text-red-600">
              <FileText size={20} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Ground Reality: The Equipment Crisis</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-0 shadow-lg bg-white overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1595804368564-90ff7d2b0e68?q=80&w=2670&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="Farmer struggling with manual labor" />
              </div>
              <CardContent className="p-6">
                <Badge className="bg-red-50 text-red-600 mb-3 border border-red-200">Manual Labor Inefficiencies</Badge>
                <h3 className="text-lg font-black mb-2 text-slate-800">The Burden of Hand Farming</h3>
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                  Due to lack of capital for tractors or advanced tillers, millions of farmers rely on manual bullock carts or hand-tilling. This slows down the sowing window dramatically affecting crop yield outcomes.
                </p>
                <div className="text-xs font-bold text-slate-400 border-t pt-3 flex items-center justify-between">
                  <span>Source: ICAR Reports</span>
                  <span className="text-primary hover:underline cursor-pointer">Read more</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white overflow-hidden group">
              <div className="h-48 overflow-hidden bg-slate-100 relative">
                 {/* Visual representation of high costs */}
                 <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <IndianRupee className="h-16 w-16 text-slate-300 mb-2" />
                    <span className="font-black text-slate-400 text-xl text-center">Equipment Cost vs<br/>Annual Income</span>
                 </div>
              </div>
              <CardContent className="p-6">
                <Badge className="bg-amber-50 text-amber-600 mb-3 border border-amber-200">Financial Disparity</Badge>
                <h3 className="text-lg font-black mb-2 text-slate-800">Prohibitive Ownership Costs</h3>
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                  An average modern tractor costs upwards of ₹6,000,000. For a marginal farmer earning ₹70,000 annually, acquiring machinery structurally leads to unmanageable debt traps.
                </p>
                <div className="text-xs font-bold text-slate-400 border-t pt-3 flex items-center justify-between">
                  <span>Source: Economic Survey</span>
                  <span className="text-primary hover:underline cursor-pointer">Read more</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-amber-500 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full -mr-10 -mt-10"></div>
              <CardContent className="p-8 relative z-10 h-full flex flex-col justify-center">
                <Tractor className="h-10 w-10 mb-4 text-white/80" />
                <h3 className="text-2xl font-black mb-3">KrushiRath's Solution</h3>
                <p className="text-white/90 font-medium mb-6 text-sm">
                  We solve this exact gap by converting "Equipment Ownership" into an "Equipment-as-a-Service" model. Farmers rent at dynamic hourly rates, avoiding capital barriers entirely.
                </p>
                <div className="mt-auto">
                  <div className="inline-flex bg-white text-amber-600 font-bold px-4 py-2 rounded-xl text-sm shadow-md">
                    Access Network Demand
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Section 2: 20 Schemes */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
             <div className="flex items-center gap-3">
               <div className="h-10 w-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                 <BookOpen size={20} />
               </div>
               <h2 className="text-3xl font-black text-slate-900 tracking-tight">Agricultural Schemes Hub</h2>
             </div>
             
             <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input 
                   type="text" 
                   placeholder="Search 20 schemes..." 
                   value={search}
                   onChange={e => setSearch(e.target.value)}
                   className="pl-10 h-11 bg-white border-slate-200 font-medium rounded-xl shadow-sm"
                />
             </div>
          </div>
          
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
             <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                   <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider border-b border-slate-100">
                      <tr>
                         <th className="px-6 py-4">Government Scheme</th>
                         <th className="px-6 py-4">Description Focus</th>
                         <th className="px-6 py-4">Eligibility Constraints</th>
                         <th className="px-6 py-4 text-center">Equipment Relevant</th>
                         <th className="px-6 py-4 text-center">Official Portal</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                      {filteredSchemes.map((scheme, idx) => (
                        <tr key={scheme.id} className="hover:bg-slate-50/50 transition-colors">
                           <td className="px-6 py-4 font-bold text-slate-800">
                             <div className="flex items-start gap-2 max-w-[200px]">
                                <span className="text-slate-300 font-mono text-xs mt-0.5">{String(idx+1).padStart(2, '0')}</span>
                                {scheme.name}
                             </div>
                           </td>
                           <td className="px-6 py-4 text-slate-600 max-w-xs">{scheme.desc}</td>
                           <td className="px-6 py-4 font-medium text-slate-700 bg-slate-50/30">
                              <div className="flex items-center gap-2">
                                <Info className="h-3.5 w-3.5 text-primary shrink-0" />
                                {scheme.eligibility}
                              </div>
                           </td>
                           <td className="px-6 py-4 text-center">
                              {scheme.relevant ? (
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase rounded-full border border-emerald-200">
                                  <CheckCircle2 size={12} /> Yes
                                </div>
                              ) : (
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-black uppercase rounded-full">
                                  <XCircle size={12} /> Indirect
                                </div>
                              )}
                           </td>
                           <td className="px-6 py-4 text-center">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="h-8 w-8 p-0 hover:bg-primary/10 hover:text-primary transition-colors"
                                onClick={() => window.open(scheme.url, '_blank')}
                                title="Visit Website"
                              >
                                <ExternalLink size={16} />
                              </Button>
                           </td>
                        </tr>
                      ))}
                      {filteredSchemes.length === 0 && (
                        <tr>
                           <td colSpan={4} className="px-6 py-12 text-center text-slate-500 font-bold">
                              No schemes found matching "{search}"
                           </td>
                        </tr>
                      )}
                   </tbody>
                </table>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FarmerSchemes;
