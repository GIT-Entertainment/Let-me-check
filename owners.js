// The big owners of each company, and the parts it owns of other public companies. From the lists of owners
// that US companies send their shareholders, and from the notices that big owners must file with the US
// regulator (SEC). Never guessed. A company that is not in this list shows Wikipedia and news links.
// make-pages.js puts each company's part in its own small file, in the folder facts.
//
// owners and stakes: [name, how much, date of the document, its place after https://www.sec.gov/Archives/edgar/data/]
// checked: the day we last looked
const officialOwners = {
  "NASDAQ:NVDA": {
    owners: [
      ["BlackRock", "7.43% of the shares", "2026-05-12", "1045810/000104581026000036/nvda-20260512.htm"],
      ["Vanguard", "7.31% of the shares", "2026-04-28", "1045810/000210011926000017/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Jen-Hsun Huang", "3.58% of the shares", "2026-05-12", "1045810/000104581026000036/nvda-20260512.htm"],
    ],
    stakes: [
      ["CoreWeave", "11.5% of the Class A shares", "2026-01-26", "1045810/000104581026000008/xslSCHEDULE_13G_X01/primary_doc.xml"],
      ["Nebius", "9.3% of the shares", "2026-07-20", "1045810/000104581026000062/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:TSLA": {
    owners: [
      ["Elon Musk", "19.8% of the shares", "2026-10-19", "1318605/000110465926116700/tm267596-1_def14a.htm"],
      ["Vanguard", "5.3% of the shares", "2026-10-19", "1318605/000110465926116700/tm267596-1_def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:AMD": {
    owners: [
      ["BlackRock", "7.7% of the shares", "2026-03-27", "2488/000119312526129057/d85856ddef14a.htm"],
      ["Vanguard", "7.48% of the shares", "2026-04-29", "2488/000210011926000052/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:GOOGL": {
    owners: [
      ["Larry Page", "27.4% of the votes", "2026-04-24", "1652044/000130817926000342/goog-20260424.htm"],
      ["Sergey Brin", "25.3% of the votes", "2026-04-24", "1652044/000130817926000342/goog-20260424.htm"],
      ["Vanguard", "7.48% of the Class A shares", "2026-04-29", "1652044/000210011926000161/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.1% of the Class A shares", "2026-04-24", "1652044/000130817926000342/goog-20260424.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:AMZN": {
    owners: [
      ["Jeffrey P. Bezos", "8.8% of the shares", "2026-04-09", "1018724/000110465926041026/tm261382-1_def14a.htm"],
      ["Vanguard", "6.77% of the shares", "2026-04-29", "1018724/000210011926000133/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "5.9% of the shares", "2026-04-09", "1018724/000110465926041026/tm261382-1_def14a.htm"],
    ],
    stakes: [
      ["X-Energy", "22.9% of the Class A shares", "2026-08-06", "1018724/000110465926092071/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Agility Robotics", "8.5% of the shares", "2026-11-12", "1018724/000110465926126255/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BETA Technologies", "5.3% of the Class A shares", "2026-02-10", "1018724/000110465926012665/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:META": {
    owners: [
      ["Mark Zuckerberg", "60.8% of the votes", "2026-04-16", "1326801/000162828026025532/meta-20260416.htm"],
      ["Vanguard", "7.49% of the Class A shares", "2026-04-30", "1326801/000210011926000840/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.2% of the Class A shares", "2026-04-16", "1326801/000162828026025532/meta-20260416.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:MSFT": {
    owners: [
      ["Vanguard", "7.48% of the shares", "2026-10-21", "789019/000119312526427849/d61756ddef14a.htm"],
      ["BlackRock", "7.30% of the shares", "2026-10-21", "789019/000119312526427849/d61756ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:AAPL": {
    owners: [
      ["Vanguard", "7.48% of the shares", "2026-04-29", "320193/000210011926000139/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.10% of the shares", "2026-01-08", "320193/000130817926000008/aapl014016-def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "TSX:SHOP": {
    owners: [
      ["BlackRock", "5.1% of the Class A shares", "2026-07-30", "1594805/000201238326003063/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    stakes: [
      ["Klaviyo", "20.83% of the shares", "2026-08-31", "1594805/000119312526377123/xslSCHEDULE_13D_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:TD": {
    owners: [
      ["BlackRock", "5.1% of the shares", "2026-04-27", "947263/000201238326001658/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "5% of the shares", "2026-07-31", "947263/000210011926001517/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:INTC": {
    owners: [
      ["US government", "8.4% of the shares", "2026-03-23", "50863/000005086326000061/proxy2026.htm"],
      ["BlackRock", "6.8% of the shares", "2026-03-23", "50863/000005086326000061/proxy2026.htm"],
      ["Vanguard", "6.52% of the shares", "2026-04-30", "50863/000210011926000597/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    stakes: [
      ["Mobileye", "79.8% of the shares", "2025-11-06", "50863/000005086325000190/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:SPCX": {
    owners: [
      ["Elon Musk", "48.4% of the Class A shares, counting shares he can turn into Class A", "2026-08-13", "1181412/000110465926095936/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Google", "7.2% of the Class A shares", "2026-08-14", "1181412/000119312526352289/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Antonio J. Gracias", "5.5% of the Class A shares", "2026-11-16", "1181412/000121390026120715/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:MU": {
    owners: [
      ["BlackRock", "7.6% of the shares", "2026-11-24", "723125/000072312526000034/mu-20261124.htm"],
      ["Vanguard", "7.4% of the shares", "2026-11-24", "723125/000072312526000034/mu-20261124.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:COST": {
    owners: [
      ["Vanguard", "7.49% of the shares", "2026-12-09", "909832/000090983226000176/cost-20261209.htm"],
      ["BlackRock", "6.93% of the shares", "2026-12-09", "909832/000090983226000176/cost-20261209.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:SNDK": {
    owners: [
      ["BlackRock", "7.7% of the shares", "2026-10-27", "2023554/000201238326003842/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.6% of the shares", "2026-10-06", "2023554/000130817926000423/sndk-20261005.htm"],
      ["Fidelity (FMR)", "5.4% of the shares", "2026-10-06", "2023554/000130817926000423/sndk-20261005.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:PLTR": {
    owners: [
      ["The founders Alexander Karp, Stephen Cohen and Peter Thiel together", "49.999999% of the votes", "2026-04-24", "1321655/000132165526000019/pltr-20260423.htm"],
      ["Vanguard", "7.28% of the Class A shares", "2026-04-30", "1321655/000210011926000893/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.9% of the Class A shares", "2026-04-24", "1321655/000132165526000019/pltr-20260423.htm"],
    ],
    stakes: [
      ["Surf Air Mobility", "8.5% of the shares", "2026-11-16", "1321655/000132165526000050/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:WMT": {
    owners: [
      ["Walton Enterprises and the Walton Family Holdings Trust", "44.21% of the shares", "2026-03-03", "104169/000114036126007628/xslSCHEDULE_13D_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:SU": {
    owners: [
      ["BlackRock", "5.2% of the shares", "2025-07-22", "311337/000205211325003371/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:CNQ": {
    owners: [
      ["Capital World Investors", "12.3% of the shares", "2026-11-13", "1017413/000142284926000172/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "5.7% of the shares", "2026-07-27", "1017413/000201238326002144/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:NKE": {
    owners: [
      ["Swoosh, LLC", "78.8% of the Class A shares", "2026-07-15", "320187/000032018726000089/nke-20260715.htm"],
      ["Vanguard", "7.5% of the Class B shares", "2026-07-15", "320187/000032018726000089/nke-20260715.htm"],
      ["Capital World Investors", "6.0% of the Class B shares", "2026-08-12", "320187/000142284926000147/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard Portfolio Management", "5.19% of the Class B shares", "2026-10-30", "320187/000210012126001085/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.0% of the Class B shares", "2026-07-15", "320187/000032018726000089/nke-20260715.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:IBM": {
    owners: [
      ["BlackRock", "8.3% of the shares", "2026-03-10", "51143/000005114326000025/ibm-20260306.htm"],
      ["Vanguard", "7.48% of the shares", "2026-04-30", "51143/000210011926000629/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "6.03% of the shares", "2026-03-10", "51143/000005114326000025/ibm-20260306.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:AVGO": {
    owners: [
      ["Vanguard", "7.49% of the shares", "2026-04-29", "1730168/000210011926000179/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.3% of the shares", "2026-03-02", "1730168/000119312526085691/d49254ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:V": {
    owners: [
      ["BlackRock", "7.35% of the Class A shares", "2026-12-09", "1403161/000130817926000453/v-20261209.htm"],
      ["Vanguard", "7.18% of the Class A shares", "2026-12-09", "1403161/000130817926000453/v-20261209.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:UBER": {
    owners: [
      ["Vanguard", "7.53% of the shares", "2026-04-30", "1543151/000210011926001088/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.82% of the shares", "2026-03-23", "1543151/000130817926000125/uber014597-def14a.htm"],
      ["Capital Research Global Investors", "5.78% of the shares", "2026-03-23", "1543151/000130817926000125/uber014597-def14a.htm"],
    ],
    stakes: [
      ["Lime (Neutron Holdings)", "22.87% of the shares", "2026-08-13", "1543151/000155278126000443/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Grab", "13.6% of the Class A shares", "2026-11-16", "1543151/000155278126000562/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Lucid", "11.52% of the shares", "2026-04-20", "1543151/000155278126000254/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Aurora Innovation", "9.2% of the shares", "2026-09-17", "1543151/000155278126000494/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["WeRide", "5.82% of the shares", "2026-03-30", "1543151/000155278126000171/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:RY": {
    owners: [
      ["Vanguard", "5.12% of the shares", "2026-10-30", "1000275/000210011926001707/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:F": {
    owners: [
      ["State Street", "8.41% of the shares", "2026-03-27", "37996/000155278126000164/e26003_f-def14a.htm"],
      ["BlackRock", "8.36% of the shares", "2026-03-27", "37996/000155278126000164/e26003_f-def14a.htm"],
      ["Vanguard", "7.47% of the shares", "2026-04-29", "37996/000210011926000565/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:MFC": {
    owners: [
      ["BlackRock", "6.5% of the shares", "2026-07-29", "1086888/000201238326002779/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:CLS": {
    owners: [
      ["Fidelity (FMR)", "6.4% of the shares", "2026-04-09", "1030894/000103089426000018/cls-20260408.htm"],
      ["BlackRock", "5.5% of the shares", "2026-04-09", "1030894/000103089426000018/cls-20260408.htm"],
    ],
    checked: "2027-01-02",
  },
  "TSX:CCO": {
    owners: [
      ["BlackRock", "5.02% of the shares", "2026-07-27", "1009001/000201238326002143/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:FTS": {
    owners: [
      ["BlackRock", "6.7% of the shares", "2026-04-24", "1666175/000201238326001420/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "5.07% of the shares", "2026-10-30", "1666175/000210011926001607/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:RKLB": {
    owners: [
      ["Peter Beck", "7.5% of the shares", "2026-04-06", "1819994/000162828026023922/rklb-20260406.htm"],
      ["Khosla Ventures", "6.1% of the shares", "2026-04-06", "1819994/000162828026023922/rklb-20260406.htm"],
      ["BlackRock", "5.2% of the shares", "2026-04-06", "1819994/000162828026023922/rklb-20260406.htm"],
      ["Vanguard", "5.19% of the shares", "2026-07-31", "1819994/000210011926001449/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:BRK.B": {
    owners: [
      ["Estate of Warren E. Buffett", "29.6% of the votes", "2026-12-21", "1067983/000119312526505717/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["Vanguard", "9.65% of the Class B shares", "2026-04-29", "1067983/000210011926000227/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    stakes: [
      ["Kraft Heinz", "27.5% of the shares", "2026-11-09", "1067983/000119312526452412/brka-20260930.htm"],
      ["Occidental Petroleum", "26.5% of the shares", "2026-11-09", "1067983/000119312526452412/brka-20260930.htm"],
      ["American Express", "22.6% of the shares", "2026-11-09", "1067983/000119312526452412/brka-20260930.htm"],
      ["Sirius XM", "37.1% of the shares", "2025-11-14", "1067983/000119312525283617/xslSCHEDULE_13G_X01/primary_doc.xml"],
      ["Liberty Live", "19.5% of the Series A shares", "2026-02-17", "1067983/000119312526054685/xslSCHEDULE_13G_X01/primary_doc.xml"],
      ["Lennar", "12.5% of the Class A shares", "2026-10-07", "1067983/000119312526417254/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Delta Air Lines", "9.8% of the shares", "2026-11-16", "1067983/000119312526464189/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["New York Times", "9.4% of the Class A shares", "2026-05-15", "1067983/000119312526227126/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Coca-Cola", "9.29% of the shares", "2026-03-16", "21344/000110465926028215/ko-20260429xdef14a.htm"],
      ["Chubb", "8.0% of the shares", "2025-11-14", "1067983/000119312525283631/xslSCHEDULE_13G_X01/primary_doc.xml"],
      ["Bank of America", "6.6% of the shares", "2026-11-16", "1067983/000119312526464211/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["VeriSign", "6.6% of the shares", "2026-11-16", "1067983/000119312526464219/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Bending Spoons", "6.4% of the shares", "2026-11-16", "1067983/000119312526464218/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Kroger", "5.9% of the shares", "2026-11-16", "1067983/000119312526464214/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:MRNA": {
    owners: [
      ["Fidelity (FMR)", "14.8% of the shares", "2026-11-05", "1682852/000031506626002811/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Stéphane Bancel", "7.6% of the shares", "2026-03-16", "1682852/000130817926000081/mrna-20260316.htm"],
      ["Vanguard", "6.53% of the shares", "2026-04-30", "1682852/000210011926000785/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.4% of the shares", "2026-03-16", "1682852/000130817926000081/mrna-20260316.htm"],
      ["Capital World Investors", "5.6% of the shares", "2026-08-12", "1682852/000142284926000128/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:CVX": {
    owners: [
      ["State Street", "7.50% of the shares", "2026-04-07", "93410/000119312526145617/d77994ddef14a.htm"],
      ["Vanguard", "7.07% of the shares", "2026-04-29", "93410/000210011926000336/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.00% of the shares", "2026-04-07", "93410/000119312526145617/d77994ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:CRM": {
    owners: [
      ["BlackRock", "8.9% of the shares", "2026-04-16", "1108524/000110852426000085/crm-20260416.htm"],
      ["Vanguard", "7.42% of the shares", "2026-04-30", "1108524/000210011926001068/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "6.0% of the shares", "2026-04-16", "1108524/000110852426000085/crm-20260416.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:BA": {
    owners: [
      ["Vanguard", "7.45% of the shares", "2026-04-29", "12927/000210011926000249/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Fidelity (FMR)", "7.0% of the shares", "2026-03-06", "12927/000119312526096787/d39411ddef14a.htm"],
      ["BlackRock", "6.8% of the shares", "2026-03-06", "12927/000119312526096787/d39411ddef14a.htm"],
    ],
    stakes: [
      ["Archer Aviation", "19.8% of the shares", "2026-12-08", "12927/000119312526491269/xslSCHEDULE_13D_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:LLY": {
    owners: [
      ["Lilly Endowment", "9.6% of the shares", "2026-10-19", "59478/000031601126000036/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.8% of the shares", "2026-03-20", "59478/000005947826000029/lly-20260317.htm"],
      ["Vanguard", "6.48% of the shares", "2026-05-01", "59478/000210011926001290/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["PNC Financial Services", "5.4% of the shares", "2026-03-20", "59478/000005947826000029/lly-20260317.htm"],
    ],
    stakes: [
      ["TRex Bio", "19.9% of the shares", "2026-10-16", "59478/000005947826000095/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["ProQR Therapeutics", "15.6% of the shares", "2026-07-24", "59478/000005947826000071/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Aktis Oncology", "11.9% of the shares", "2026-01-15", "59478/000119312526013469/xslSCHEDULE_13D_X01/primary_doc.xml"],
      ["Ionetix", "7.9% of the shares", "2026-07-24", "59478/000005947826000070/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Scribe Therapeutics", "7.3% of the shares", "2026-07-30", "59478/000005947826000072/xslSCHEDULE_13D_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:CRWD": {
    owners: [
      ["Vanguard", "7.27% of the shares", "2026-05-05", "1535527/000110465926055599/tm2532333-4_def14a.htm"],
      ["BlackRock", "6.70% of the shares", "2026-05-05", "1535527/000110465926055599/tm2532333-4_def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:PFE": {
    owners: [
      ["BlackRock", "7.70% of the shares", "2026-03-12", "78003/000007800326000033/pfe-20260312.htm"],
      ["Vanguard", "7.51% of the shares", "2026-05-01", "78003/000210011926001294/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.10% of the shares", "2026-03-12", "78003/000007800326000033/pfe-20260312.htm"],
    ],
    stakes: [
      ["Allogene Therapeutics", "9.0% of the shares", "2026-02-13", "78003/000007800326000022/xslSCHEDULE_13D_X01/primary_doc.xml"],
      ["TRex Bio", "7.2% of the shares", "2026-10-16", "78003/000007800326000118/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:SBUX": {
    owners: [
      ["Capital Research Global Investors", "9.0% of the shares", "2026-05-14", "829224/000142284826000083/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Capital World Investors", "8.2% of the shares", "2026-08-12", "829224/000142284926000151/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.51% of the shares", "2026-04-30", "829224/000210011926001124/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:KO": {
    owners: [
      ["Berkshire Hathaway", "9.29% of the shares", "2026-03-16", "21344/000110465926028215/ko-20260429xdef14a.htm"],
      ["BlackRock", "7.28% of the shares", "2026-03-16", "21344/000110465926028215/ko-20260429xdef14a.htm"],
      ["Vanguard", "6.43% of the shares", "2026-04-29", "21344/000210011926000313/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    stakes: [
      ["Monster Beverage", "21.0% of the shares", "2025-01-28", "21344/000155278125000017/xslSCHEDULE_13D_X01/primary_doc.xml"],
      ["Coca-Cola Europacific Partners", "17.1% of the shares", "2025-05-13", "21344/000095017025070143/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:PANW": {
    owners: [
      ["Vanguard", "7.4% of the shares", "2026-10-27", "1327567/000130817926000432/panw-20261027.htm"],
      ["BlackRock", "6.0% of the shares", "2026-10-27", "1327567/000130817926000432/panw-20261027.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:LMT": {
    owners: [
      ["State Street", "14.9% of the shares", "2026-03-26", "936468/000093646826000004/lmt-20260326.htm"],
      ["BlackRock", "7.4% of the shares", "2026-03-26", "936468/000093646826000004/lmt-20260326.htm"],
      ["Vanguard", "6.99% of the shares", "2026-04-30", "936468/000210011926000760/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MCD": {
    owners: [
      ["Vanguard", "7.52% of the shares", "2026-04-30", "63908/000210011926000873/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.3% of the shares", "2026-04-07", "63908/000119312526145548/mcd-20260407.htm"],
      ["State Street", "5.1% of the shares", "2026-08-07", "63908/000009375126000496/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:NET": {
    owners: [
      ["Matthew Prince", "39.0% of the votes", "2026-06-09", "1477333/000119312526263809/d160227ddef14a.htm"],
      ["Michelle Zatlyn", "13.4% of the votes", "2026-06-09", "1477333/000119312526263809/d160227ddef14a.htm"],
      ["Capital World Investors", "8.3% of the Class A shares", "2026-11-13", "1477333/000142284926000180/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "5.2% of the Class A shares", "2026-06-09", "1477333/000119312526263809/d160227ddef14a.htm"],
      ["Vanguard", "5.2% of the Class A shares", "2026-06-09", "1477333/000119312526263809/d160227ddef14a.htm"],
      ["Vanguard Portfolio Management", "5.0% of the Class A shares", "2026-06-09", "1477333/000119312526263809/d160227ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:XOM": {
    owners: [
      ["Vanguard", "7.62% of the shares", "2026-10-30", "2115436/000210011926001597/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.2% of the shares", "2026-10-27", "2115436/000201238326003778/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.1% of the shares", "2026-11-10", "2115436/000009375126000654/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:PEP": {
    owners: [
      ["BlackRock", "8.2% of the shares", "2026-03-27", "77476/000130817926000169/pep015012_def14a.htm"],
      ["Vanguard", "7.51% of the shares", "2026-04-29", "77476/000210011926000055/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:JPM": {
    owners: [
      ["BlackRock", "7.15% of the shares", "2026-04-06", "19617/000001961726000096/jpm-20260402.htm"],
      ["Vanguard", "7.06% of the shares", "2026-04-30", "19617/000210011926000693/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:JNJ": {
    owners: [
      ["BlackRock", "7.7% of the shares", "2026-03-11", "200406/000020040626000063/jnj-20260309.htm"],
      ["Vanguard", "7.49% of the shares", "2026-05-01", "200406/000210011926001295/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.5% of the shares", "2026-03-11", "200406/000020040626000063/jnj-20260309.htm"],
    ],
    stakes: [
      ["CVRx", "15.4% of the shares", "2026-01-12", "200406/000090445426000015/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:VZ": {
    owners: [
      ["BlackRock", "8.3% of the shares", "2026-04-06", "732712/000130817926000210/vz014688_def14a.htm"],
      ["Vanguard", "7.18% of the shares", "2026-04-30", "732712/000210011926001207/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.2% of the shares", "2026-04-06", "732712/000130817926000210/vz014688_def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:T": {
    owners: [
      ["Vanguard", "7.53% of the shares", "2026-04-29", "732717/000210011926000102/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.5% of the shares", "2026-03-23", "732717/000119312526119888/d919223ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "TSX:CP": {
    owners: [
      ["BlackRock", "5.02% of the shares", "2026-10-27", "16875/000201238326003718/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:UNH": {
    owners: [
      ["BlackRock", "7.99% of the shares", "2026-04-21", "731766/000110465926046125/tm261387-6_def14a.htm"],
      ["Vanguard", "7.50% of the shares", "2026-04-30", "731766/000210011926001233/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5% of the shares", "2026-08-07", "731766/000009375126000551/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ASTS": {
    owners: [
      ["Abel Avellan", "71.6% of the votes", "2026-04-28", "1780312/000149315226019384/formdef14a.htm"],
      ["BlackRock", "5.4% of the Class A shares", "2026-10-27", "1780312/000201238326003748/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Rakuten", "5.3% of the Class A shares", "2026-05-05", "1780312/000095010326006879/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["Vanguard", "5.11% of the Class A shares", "2026-10-30", "1780312/000210011926001548/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:CRWV": {
    owners: [
      ["Michael Intrator", "38.70% of the votes", "2026-04-22", "1769628/000176962826000191/crwv-20260422.htm"],
      ["Brian Venturo", "20.30% of the votes", "2026-04-22", "1769628/000176962826000191/crwv-20260422.htm"],
      ["Brannin McBee", "14.59% of the votes", "2026-04-22", "1769628/000176962826000191/crwv-20260422.htm"],
      ["Magnetar Financial", "14.9% of the Class A shares", "2026-05-06", "1769628/000110465926056551/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Nvidia", "10.66% of the Class A shares", "2026-04-22", "1769628/000176962826000191/crwv-20260422.htm"],
      ["Jane Street", "6.2% of the Class A shares", "2026-08-12", "1769628/000159588826000098/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:FTNT": {
    owners: [
      ["Ken Xie", "9.8% of the shares", "2026-04-29", "1262039/000207709626000106/ea0287420-01.htm"],
      ["Michael Xie", "9.3% of the shares", "2026-04-29", "1262039/000207709626000106/ea0287420-01.htm"],
      ["BlackRock", "7.4% of the shares", "2026-04-29", "1262039/000207709626000106/ea0287420-01.htm"],
      ["Vanguard", "6.21% of the shares", "2026-04-29", "1262039/000210011926000514/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:ABBV": {
    owners: [
      ["BlackRock", "8.09% of the shares", "2026-03-23", "1551152/000110465926033387/abbv-20260508xdef14a.htm"],
      ["Vanguard", "7.51% of the shares", "2026-04-29", "1551152/000210011926000126/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    stakes: [
      ["Xilio Therapeutics", "9.0% of the shares", "2025-02-18", "1551152/000110465925014772/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:NOC": {
    owners: [
      ["State Street", "9.8% of the shares", "2026-04-03", "1133421/000113342126000007/noc-20260401.htm"],
      ["BlackRock", "7.5% of the shares", "2026-04-03", "1133421/000113342126000007/noc-20260401.htm"],
      ["Vanguard", "7.22% of the shares", "2026-04-30", "1133421/000210011926000866/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:TMUS": {
    owners: [
      ["Deutsche Telekom", "55.9% of the shares", "2026-10-29", "1283699/000095015726001134/xslSCHEDULE_13D_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MRK": {
    owners: [
      ["BlackRock", "8.17% of the shares", "2026-04-08", "310158/000119312526147704/d85708ddef14a.htm"],
      ["Vanguard", "7.53% of the shares", "2026-04-30", "310158/000210011926000859/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    stakes: [
      ["Evaxion", "19.96% of the shares", "2025-02-03", "310158/000110465925008629/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ZS": {
    owners: [
      ["Ajay Mangal, as trustee", "17.7% of the shares", "2026-11-23", "1713683/000171368326000223/zs-20261123.htm"],
      ["Jay Chaudhry", "16.4% of the shares", "2026-11-23", "1713683/000171368326000223/zs-20261123.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:AMGN": {
    owners: [
      ["BlackRock", "7.6% of the shares", "2026-04-07", "318154/000119312526145588/d13946ddef14a.htm"],
      ["Vanguard", "7.51% of the shares", "2026-04-29", "318154/000210011926000132/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.5% of the shares", "2026-04-07", "318154/000119312526145588/d13946ddef14a.htm"],
      ["Capital World Investors", "5.5% of the shares", "2026-05-14", "318154/000142284926000085/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:OKTA": {
    owners: [
      ["Todd McKinnon", "26.7% of the votes", "2026-05-07", "1660134/000166013426000036/okta-20260507.htm"],
      ["BlackRock", "10.3% of the Class A shares", "2026-05-07", "1660134/000166013426000036/okta-20260507.htm"],
      ["Fidelity (FMR)", "8.0% of the Class A shares", "2026-11-05", "1660134/000031506626002822/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard Portfolio Management", "5.5% of the Class A shares", "2026-05-07", "1660134/000166013426000036/okta-20260507.htm"],
      ["Vanguard", "5.4% of the Class A shares", "2026-05-07", "1660134/000166013426000036/okta-20260507.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:NFLX": {
    owners: [
      ["Vanguard", "7.49% of the shares", "2026-04-30", "1065280/000210011926000856/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.34% of the shares", "2026-04-16", "1065280/000119312526159286/d20613ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:ORCL": {
    owners: [
      ["Lawrence J. Ellison", "38.2% of the shares", "2026-09-25", "1341439/000119312526402816/orcl-20260925.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:CSCO": {
    owners: [
      ["BlackRock", "8.9% of the shares", "2026-10-29", "858877/000130817926000439/csco-20261029.htm"],
      ["Vanguard", "7.2% of the shares", "2026-10-29", "858877/000130817926000439/csco-20261029.htm"],
      ["State Street", "5.0% of the shares", "2026-10-29", "858877/000130817926000439/csco-20261029.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MA": {
    owners: [
      ["BlackRock", "7.7% of the Class A shares", "2026-04-27", "1141391/000114139126000021/ma-20260427.htm"],
      ["Mastercard Foundation", "7.4% of the Class A shares", "2026-04-27", "1141391/000114139126000021/ma-20260427.htm"],
      ["Vanguard", "6.82% of the Class A shares", "2026-04-30", "1141391/000210011926000867/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:HD": {
    owners: [
      ["Vanguard", "7.51% of the shares", "2026-04-30", "354950/000210011926000600/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.1% of the shares", "2026-04-07", "354950/000035495026000090/hd-20260406.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:DIS": {
    owners: [
      ["Vanguard", "7.49% of the shares", "2026-04-30", "1744489/000210011926001267/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.9% of the shares", "2026-01-22", "1744489/000174448926000013/dis-20260122.htm"],
    ],
    stakes: [
      ["FuboTV", "72.9% of the shares", "2026-03-20", "1744489/000095015726000406/xslSCHEDULE_13D_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:BAC": {
    owners: [
      ["BlackRock", "6.9% of the shares", "2026-03-23", "70858/000119312526118929/d43888ddef14a.htm"],
      ["Berkshire Hathaway", "6.6% of the shares", "2026-11-16", "70858/000119312526464211/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "6.59% of the shares", "2026-04-29", "70858/000210011926000199/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:QCOM": {
    owners: [
      ["BlackRock", "8.71% of the shares", "2026-01-22", "804328/000110465926005781/tm2528704-1_def14a.htm"],
      ["Vanguard", "7.51% of the shares", "2026-04-30", "804328/000210011926000917/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5% of the shares", "2026-11-10", "804328/000009375126000708/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:PG": {
    owners: [
      ["Vanguard", "7.52% of the shares", "2026-08-28", "80424/000119312526372211/pg-20260826.htm"],
      ["BlackRock", "6.70% of the shares", "2026-08-28", "80424/000119312526372211/pg-20260826.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:GM": {
    owners: [
      ["BlackRock", "8.3% of the shares", "2026-04-20", "1467858/000146785826000022/gm-20260420.htm"],
      ["Vanguard", "7.47% of the shares", "2026-04-29", "1467858/000210011926000520/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.2% of the shares", "2026-04-20", "1467858/000146785826000022/gm-20260420.htm"],
    ],
    checked: "2027-01-02",
  },
  "TSX:BNS": {
    owners: [
      ["Bank of Montreal (BMO)", "13.02% of the shares", "2026-05-13", "9631/000092797126000069/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:CM": {
    owners: [
      ["Vanguard", "5.01% of the shares", "2026-07-31", "1045520/000210011926001367/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:MG": {
    owners: [
      ["Pzena Investment Management", "8.8% of the shares", "2026-07-15", "749098/000102779626000040/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.2% of the shares", "2026-07-29", "749098/000201238326002780/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:QSR": {
    owners: [
      ["3G Restaurant Brands Holdings", "21.3% of the shares", "2026-08-12", "1618756/000095014226002324/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["Capital World Investors", "12.7% of the common shares", "2026-04-23", "1618756/000119312526171760/d22888ddef14a.htm"],
      ["Pershing Square", "7.8% of the shares", "2026-05-08", "1618756/000114036126020328/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["BlackRock", "6.6% of the common shares", "2026-04-23", "1618756/000119312526171760/d22888ddef14a.htm"],
      ["Vanguard", "5% of the shares", "2026-10-30", "1618756/000210011926001706/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:INSM": {
    owners: [
      ["Fidelity (FMR)", "7.4% of the shares", "2026-08-06", "1104506/000031506626002040/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.5% of the shares", "2026-04-01", "1104506/000110450626000022/insm-20260401.htm"],
      ["Vanguard", "5.34% of the shares", "2026-04-30", "1104506/000210011926000647/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ADBE": {
    owners: [
      ["BlackRock", "9.4% of the shares", "2026-07-27", "796343/000201238326002160/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.61% of the shares", "2026-04-29", "796343/000210011926000106/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.2% of the shares", "2026-08-07", "796343/000009375126000403/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:AEM": {
    owners: [
      ["BlackRock", "5.8% of the shares", "2025-04-17", "2809/000157641925000848/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    stakes: [
      ["Collective Mining", "14.99% of the shares", "2025-03-20", "2809/000110465925026197/xslSCHEDULE_13G_X01/primary_doc.xml"],
      ["Fury Gold Mines", "9.9% of the shares", "2025-05-29", "2809/000110465925054234/xslSCHEDULE_13G_X01/primary_doc.xml"],
      ["Perpetua Resources", "8.71% of the shares", "2025-10-31", "2809/000110465925104800/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:NTR": {
    owners: [
      ["BlackRock", "5.2% of the shares", "2026-04-27", "1725964/000201238326001655/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "5% of the shares", "2026-07-31", "1725964/000210011926001516/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:SLF": {
    owners: [
      ["BlackRock", "7.3% of the shares", "2025-02-05", "1097362/000201238325001169/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:ABX": {
    owners: [
      ["BlackRock", "5.0% of the shares", "2025-07-17", "756894/000205211325002955/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:DUK": {
    owners: [
      ["Vanguard", "7.54% of the shares", "2026-04-29", "1326160/000210011926000469/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.52% of the shares", "2026-03-20", "1326160/000110465926032443/tm261356-4_def14a.htm"],
      ["State Street", "5.42% of the shares", "2026-03-20", "1326160/000110465926032443/tm261356-4_def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:COF": {
    owners: [
      ["Vanguard", "7.51% of the shares", "2026-04-29", "927628/000210011926000222/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.1% of the shares", "2026-03-25", "927628/000119312526124131/d701179ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:C": {
    owners: [
      ["Vanguard", "7.22% of the shares", "2026-04-29", "831001/000210011926000307/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.9% of the shares", "2026-04-02", "831001/000120677426000185/citi4583461-def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:GS": {
    owners: [
      ["BlackRock", "7.80% of the shares", "2026-03-20", "886982/000119312526117433/gs-20260319.htm"],
      ["Vanguard", "7.19% of the shares", "2026-04-30", "886982/000210011926000646/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "6.65% of the shares", "2026-03-20", "886982/000119312526117433/gs-20260319.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:SCHW": {
    owners: [
      ["Vanguard", "7.18% of the shares", "2026-04-29", "316709/000210011926000308/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Charles R. Schwab", "5.9% of the shares", "2026-04-06", "316709/000119312526142826/d930509ddef14a.htm"],
      ["BlackRock", "5.6% of the shares", "2026-04-06", "316709/000119312526142826/d930509ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:LULU": {
    owners: [
      ["Dennis J. Wilson", "8.6% of the shares", "2026-09-03", "1397187/000119312526382473/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["Vanguard", "7.22% of the shares", "2026-04-28", "1397187/000210011926000036/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "5.8% of the shares", "2026-10-27", "1397187/000201238326003920/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Capital World Investors", "5.7% of the shares", "2026-11-13", "1397187/000142284926000209/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:SO": {
    owners: [
      ["Vanguard", "7.42% of the shares", "2026-04-30", "92122/000210011926001157/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.9% of the shares", "2026-04-03", "92122/000009212226000028/so-20260402.htm"],
      ["State Street", "5.7% of the shares", "2026-04-03", "92122/000009212226000028/so-20260402.htm"],
      ["Capital World Investors", "5.6% of the shares", "2026-05-14", "92122/000142284926000100/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:NEE": {
    owners: [
      ["BlackRock", "8.5% of the shares", "2026-10-27", "753308/000201238326003821/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.55% of the shares", "2026-04-30", "753308/000210011926000865/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.58% of the shares", "2026-04-01", "753308/000110465926038551/tm261592-1_def14a.htm"],
      ["JPMorgan Chase", "5.2% of the shares", "2026-05-13", "753308/000001961726000223/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    stakes: [
      ["OPAL Fuels", "7.4% of the Class A shares", "2026-03-10", "753308/000112329226000357/xslSCHEDULE_13D_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:FCX": {
    owners: [
      ["Vanguard", "7.49% of the shares", "2026-04-29", "831259/000210011926000529/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.2% of the shares", "2026-04-23", "831259/000119312526173666/d30227ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:UNP": {
    owners: [
      ["Vanguard", "7.55% of the shares", "2026-04-30", "100885/000210011926001198/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.08% of the shares", "2026-03-25", "100885/000010088526000098/unp-20260324.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:CAT": {
    owners: [
      ["Vanguard", "7.47% of the shares", "2026-04-29", "18230/000210011926000346/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "7.4% of the shares", "2026-04-30", "18230/000130817926000358/cat014496-def14a.htm"],
      ["BlackRock", "6.6% of the shares", "2026-04-30", "18230/000130817926000358/cat014496-def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:TXN": {
    owners: [
      ["BlackRock", "8.5% of the shares", "2026-03-04", "97476/000009747626000078/txn-20260303.htm"],
      ["Vanguard", "7.49% of the shares", "2026-04-30", "97476/000210011926001153/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:AMAT": {
    owners: [
      ["BlackRock", "9.69% of the shares", "2026-01-28", "6951/000119312526027307/d71992ddef14a.htm"],
      ["Vanguard", "7.49% of the shares", "2026-04-29", "6951/000210011926000140/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:GILD": {
    owners: [
      ["BlackRock", "8.20% of the shares", "2026-03-20", "882095/000130817926000106/gild014721-def14a.htm"],
      ["Vanguard", "7.51% of the shares", "2026-04-29", "882095/000210011926000510/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Fidelity (FMR)", "5.28% of the shares", "2026-03-20", "882095/000130817926000106/gild014721-def14a.htm"],
    ],
    stakes: [
      ["Galapagos", "29.9% of the shares", "2025-01-10", "882095/000110465925002505/xslSCHEDULE_13D_X01/primary_doc.xml"],
      ["Assembly Biosciences", "25.1% of the shares", "2026-05-27", "882095/000112329226000750/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["Xilio Therapeutics", "19.9% of the shares", "2026-02-12", "882095/000112329226000166/xslSCHEDULE_13G_X01/primary_doc.xml"],
      ["Arcus Biosciences", "17.7% of the shares", "2026-12-16", "882095/000112329226001697/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["Aspen Neuroscience", "9.9% of the shares", "2026-11-06", "882095/000112329226001496/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:TMO": {
    owners: [
      ["BlackRock", "7.62% of the shares", "2026-04-07", "97745/000119312526144585/d66426ddef14a.htm"],
      ["Vanguard", "7.53% of the shares", "2026-04-30", "97745/000210011926001108/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Fidelity (FMR)", "6.0% of the shares", "2026-11-05", "97745/000031506626002874/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:SOFI": {
    owners: [
      ["Vanguard", "5.34% of the shares", "2026-04-30", "1818874/000210011926000989/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "5.1% of the shares", "2026-04-30", "1818874/000181887426000032/sofi-20260430.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:TJX": {
    owners: [
      ["BlackRock", "8.9% of the shares", "2026-04-30", "109198/000010919826000015/tjx-20260430.htm"],
      ["Vanguard", "7.49% of the shares", "2026-04-30", "109198/000210011926001172/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:PM": {
    owners: [
      ["Capital World Investors", "8.17% of the shares", "2026-03-26", "1413329/000162828026021169/pmi-20260325.htm"],
      ["Vanguard", "7.48% of the shares", "2026-04-30", "1413329/000210011926000901/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.22% of the shares", "2026-03-26", "1413329/000162828026021169/pmi-20260325.htm"],
      ["Capital Research Global Investors", "5.1% of the shares", "2026-05-14", "1413329/000142284826000081/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:GE": {
    owners: [
      ["BlackRock", "7.9% of the shares", "2026-03-12", "40545/000004054526000018/ge-20260312.htm"],
      ["Vanguard", "7.33% of the shares", "2026-04-29", "40545/000210011926000532/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Fidelity (FMR)", "5.0% of the shares", "2026-05-06", "40545/000031506626001191/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    stakes: [
      ["BETA Technologies", "9.2% of the Class A shares", "2025-11-10", "40545/000119312525274279/xslSCHEDULE_13D_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MS": {
    owners: [
      ["Mitsubishi UFJ Financial Group", "24.12% of the shares", "2026-07-15", "895421/000119312526304251/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["State Street", "7.2% of the shares", "2026-04-02", "895421/000114036126012975/ny20058185x1_def14a.htm"],
      ["BlackRock", "5.7% of the shares", "2026-04-02", "895421/000114036126012975/ny20058185x1_def14a.htm"],
      ["Vanguard", "5.65% of the shares", "2026-04-30", "895421/000210011926000826/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:WFC": {
    owners: [
      ["BlackRock", "8.61% of the shares", "2026-03-18", "72971/000007297126000200/wfc-20260318.htm"],
      ["Vanguard", "7.50% of the shares", "2026-04-30", "72971/000210011926001271/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:AXP": {
    owners: [
      ["Berkshire Hathaway", "22.1% of the shares", "2026-03-25", "4962/000110465926034163/tm2519434-8_def14a.htm"],
      ["BlackRock", "6.4% of the shares", "2026-03-25", "4962/000110465926034163/tm2519434-8_def14a.htm"],
      ["Vanguard", "5.58% of the shares", "2026-04-29", "4962/000210011926000099/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:RTX": {
    owners: [
      ["BlackRock", "7.8% of the shares", "2026-03-09", "101829/000130817926000036/rtx014050-def14a.htm"],
      ["Vanguard", "7.47% of the shares", "2026-04-30", "101829/000210011926001059/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "6.8% of the shares", "2026-03-09", "101829/000130817926000036/rtx014050-def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:CVS": {
    owners: [
      ["BlackRock", "8.30% of the shares", "2026-04-03", "64803/000130817926000201/cvs014969-def14a.htm"],
      ["Vanguard", "7.51% of the shares", "2026-04-29", "64803/000210011926000439/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Capital World Investors", "5.50% of the shares", "2026-04-03", "64803/000130817926000201/cvs014969-def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:BMY": {
    owners: [
      ["Vanguard", "7.49% of the shares", "2026-04-29", "14272/000210011926000248/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.1% of the shares", "2026-03-25", "14272/000001427226000006/bmy-20260325.htm"],
      ["State Street", "5% of the shares", "2026-08-07", "14272/000009375126000422/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:DE": {
    owners: [
      ["Cascade Investment (Bill Gates)", "8.74% of the shares", "2026-01-14", "315189/000110465926003618/de-20260225xdef14a.htm"],
      ["Vanguard", "7.04% of the shares", "2026-04-29", "315189/000210011926000445/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.36% of the shares", "2026-01-14", "315189/000110465926003618/de-20260225xdef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:CMCSA": {
    owners: [
      ["Brian L. Roberts", "33 1/3% of the votes", "2026-04-24", "1166691/000119312526177138/cmcsa-20260424.htm"],
      ["Vanguard", "7.52% of the Class A shares", "2026-04-29", "1166691/000210011926000365/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.4% of the Class A shares", "2026-04-24", "1166691/000119312526177138/cmcsa-20260424.htm"],
      ["State Street", "5.1% of the Class A shares", "2026-04-24", "1166691/000119312526177138/cmcsa-20260424.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:INTU": {
    owners: [
      ["BlackRock", "8.84% of the shares", "2026-11-25", "896878/000089687826000053/intu-20261125.htm"],
      ["Vanguard", "7.87% of the shares", "2026-11-25", "896878/000089687826000053/intu-20261125.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:COP": {
    owners: [
      ["Vanguard", "7.52% of the shares", "2026-04-29", "1163165/000210011926000332/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.0% of the shares", "2026-03-30", "1163165/000110465926036366/tm2523177-3_def14a.htm"],
      ["State Street", "5.9% of the shares", "2026-03-30", "1163165/000110465926036366/tm2523177-3_def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:NOW": {
    owners: [
      ["BlackRock", "8.8% of the shares", "2026-04-06", "1373715/000137371526000039/now-20260406.htm"],
      ["Vanguard", "7.49% of the shares", "2026-04-30", "1373715/000210011926001039/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:GEV": {
    owners: [
      ["Vanguard", "7.47% of the shares", "2026-04-29", "1996810/000210011926000498/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.5% of the shares", "2026-04-03", "1996810/000199681026000049/gev-20260402.htm"],
      ["Fidelity (FMR)", "5.5% of the shares", "2026-11-05", "1996810/000031506626002757/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:ACN": {
    owners: [
      ["BlackRock", "8.7% of the shares", "2026-12-17", "1467373/000130817926000464/acn-20261215.htm"],
      ["Vanguard", "7.8% of the shares", "2026-12-17", "1467373/000130817926000464/acn-20261215.htm"],
      ["State Street", "5.7% of the shares", "2026-12-17", "1467373/000130817926000464/acn-20261215.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:BKNG": {
    owners: [
      ["BlackRock", "8.2% of the shares", "2026-04-21", "1075531/000130817926000310/bkng-20260420.htm"],
      ["Vanguard", "7.56% of the shares", "2026-04-29", "1075531/000210011926000276/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:SNOW": {
    owners: [
      ["BlackRock", "6.4% of the shares", "2026-07-30", "1640147/000201238326003152/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "5.13% of the shares", "2026-04-30", "1640147/000210011926000983/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:ANET": {
    owners: [
      ["The Bechtolsheim Family Trust", "14.6% of the shares", "2026-04-16", "1596532/000119312526158942/d66465ddef14a.htm"],
      ["Vanguard", "6.25% of the shares", "2026-04-29", "1596532/000210011926000141/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "5.9% of the shares", "2026-04-16", "1596532/000119312526158942/d66465ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:HOOD": {
    owners: [
      ["Baiju Bhatt", "32.0% of the votes", "2026-04-22", "1783879/000178387926000053/hood-20260422.htm"],
      ["Vladimir Tenev", "26.1% of the votes", "2026-04-22", "1783879/000178387926000053/hood-20260422.htm"],
      ["Vanguard", "7.48% of the Class A shares", "2026-04-30", "1783879/000210011926000987/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.0% of the Class A shares", "2026-04-22", "1783879/000178387926000053/hood-20260422.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:COIN": {
    owners: [
      ["Brian Armstrong", "49.6% of the votes", "2026-04-24", "1679788/000167978826000045/coin-20260424.htm"],
      ["Trusts set up by Brian Armstrong", "18.9% of the votes", "2026-04-24", "1679788/000167978826000045/coin-20260424.htm"],
      ["Frederick Ernest Ehrsam III", "10.6% of the votes", "2026-04-24", "1679788/000167978826000045/coin-20260424.htm"],
      ["Vanguard", "7.32% of the Class A shares", "2026-04-29", "1679788/000210011926000293/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.6% of the Class A shares", "2026-04-24", "1679788/000167978826000045/coin-20260424.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:DASH": {
    owners: [
      ["Tony Xu, counting votes that other holders gave him", "55.5% of the votes", "2026-04-20", "1792789/000179278926000018/dash-20260420.htm"],
      ["Vanguard", "6.62% of the Class A shares", "2026-04-29", "1792789/000210011926000397/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "5.8% of the Class A shares", "2026-04-20", "1792789/000179278926000018/dash-20260420.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ABNB": {
    owners: [
      ["Brian Chesky", "31.9% of the votes", "2026-04-24", "1559720/000119312526175062/d936646ddef14a.htm"],
      ["Nathan Blecharczyk", "31.1% of the votes", "2026-04-24", "1559720/000119312526175062/d936646ddef14a.htm"],
      ["Joseph Gebbia", "17.6% of the votes", "2026-04-24", "1559720/000119312526175062/d936646ddef14a.htm"],
      ["Vanguard", "7.15% of the Class A shares", "2026-04-29", "1559720/000210011926000090/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ISRG": {
    owners: [
      ["BlackRock", "8.6% of the shares", "2026-03-13", "1035267/000103526726000023/isrg-20260313.htm"],
      ["Vanguard", "7.49% of the shares", "2026-04-30", "1035267/000210011926000758/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:VRTX": {
    owners: [
      ["Capital World Investors", "10.1% of the shares", "2026-05-14", "875320/000142284926000080/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "8.6% of the shares", "2026-04-02", "875320/000087532026000153/vrtx-20260402.htm"],
      ["Vanguard", "7.49% of the shares", "2026-04-30", "875320/000210011926001217/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Capital Research Global Investors", "7.0% of the shares", "2026-11-13", "875320/000142284826000142/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:RBLX": {
    owners: [
      ["David Baszucki", "58.8% of the votes", "2026-04-16", "1315098/000110465926044362/rblx-20260528xdef14a.htm"],
      ["Fidelity (FMR)", "7.6% of the Class A shares", "2026-11-05", "1315098/000031506626002841/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "5.4% of the Class A shares", "2026-04-16", "1315098/000110465926044362/rblx-20260528xdef14a.htm"],
      ["Vanguard", "5.17% of the Class A shares", "2026-04-30", "1315098/000210011926000985/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:APP": {
    owners: [
      ["Adam Foroughi", "61.6% of the votes", "2026-04-21", "1751008/000175100826000028/app-20260420.htm"],
      ["BlackRock", "7.0% of the Class A shares", "2026-04-21", "1751008/000175100826000028/app-20260420.htm"],
      ["Vanguard", "6.29% of the Class A shares", "2026-04-29", "1751008/000210011926000091/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Angel Pride Holdings", "5.6% of the Class A shares", "2026-04-21", "1751008/000175100826000028/app-20260420.htm"],
      ["Fidelity (FMR)", "5.1% of the Class A shares", "2026-05-06", "1751008/000031506626001117/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:DELL": {
    owners: [
      ["Michael S. Dell and related holders", "77.5% of the votes", "2026-05-15", "1571996/000119312526226734/d132444ddef14a.htm"],
      ["Silver Lake", "13.4% of the votes", "2026-05-15", "1571996/000119312526226734/d132444ddef14a.htm"],
      ["BlackRock", "7.0% of the Class C shares", "2026-05-15", "1571996/000119312526226734/d132444ddef14a.htm"],
      ["Vanguard", "6.9% of the Class C shares", "2026-05-15", "1571996/000119312526226734/d132444ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:SMCI": {
    owners: [
      ["Charles Liang and Sara Liu", "12.0% of the shares", "2026-12-23", "1375365/000137536526000029/smci-20261223.htm"],
      ["BlackRock", "6.2% of the shares", "2026-12-23", "1375365/000137536526000029/smci-20261223.htm"],
      ["Vanguard", "5.7% of the shares", "2026-12-23", "1375365/000137536526000029/smci-20261223.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:MRVL": {
    owners: [
      ["BlackRock", "9.0% of the shares", "2026-07-29", "1835632/000201238326002903/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.63% of the shares", "2026-07-31", "1835632/000210011926001498/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:DDOG": {
    owners: [
      ["Olivier Pomel", "17.3% of the votes", "2026-04-29", "1561550/000162828026028118/ddog-20260429.htm"],
      ["Alexis Lê-Quôc", "15.5% of the votes", "2026-04-29", "1561550/000162828026028118/ddog-20260429.htm"],
      ["BlackRock", "8.0% of the Class A shares", "2026-04-29", "1561550/000162828026028118/ddog-20260429.htm"],
      ["Vanguard", "7.46% of the Class A shares", "2026-04-29", "1561550/000210011926000394/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard Portfolio Management", "5.37% of the Class A shares", "2026-04-29", "1561550/000210012126000285/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:ABT": {
    owners: [
      ["BlackRock", "7.7% of the shares", "2026-03-13", "1800/000130817926000064/abt-20260311.htm"],
      ["Vanguard", "7.50% of the shares", "2026-04-29", "1800/000210011926000151/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:NEM": {
    owners: [
      ["BlackRock", "8.70% of the shares", "2026-03-26", "1164727/000110465926035211/nem-20260512xdef14a.htm"],
      ["Vanguard", "7.70% of the shares", "2026-04-29", "1164727/000210011926000070/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:LOW": {
    owners: [
      ["Vanguard", "7.50% of the shares", "2026-04-30", "60667/000210011926000711/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Fidelity (FMR)", "7.3% of the shares", "2026-11-05", "60667/000031506626002776/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.1% of the shares", "2026-04-16", "60667/000006066726000056/low-20260415.htm"],
      ["JPMorgan Chase", "6.6% of the shares", "2026-04-16", "60667/000006066726000056/low-20260415.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:BLK": {
    owners: [
      ["Vanguard", "6.87% of the shares", "2026-04-27", "2012383/000210011926000002/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.17% of the shares", "2026-04-10", "2012383/000130817926000262/ny-20260410.htm"],
      ["Kuwait Investment Authority", "5.14% of the shares", "2026-04-10", "2012383/000130817926000262/ny-20260410.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:PLD": {
    owners: [
      ["BlackRock", "10.0% of the shares", "2026-06-04", "1045609/000201238326001864/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.52% of the shares", "2026-04-30", "1045609/000210011926000946/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "6.71% of the shares", "2026-03-19", "1045609/000119312526115132/d36709ddef14a.htm"],
      ["Vanguard Portfolio Management", "5.79% of the shares", "2026-04-29", "1045609/000210012126000571/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:SPG": {
    owners: [
      ["BlackRock", "10.45% of the shares", "2026-04-01", "1063761/000110465926038320/spg-20260513xdef14a.htm"],
      ["Vanguard Portfolio Management", "8.62% of the shares", "2026-07-31", "1063761/000210012126000973/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Melvin Simon & Associates and related owners", "8.29% of the shares", "2026-04-01", "1063761/000110465926038320/spg-20260513xdef14a.htm"],
      ["Vanguard", "7.38% of the shares", "2026-04-30", "1063761/000210011926001030/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "7.02% of the shares", "2026-04-01", "1063761/000110465926038320/spg-20260513xdef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:O": {
    owners: [
      ["BlackRock", "9.8% of the shares", "2026-03-25", "726728/000072672826000021/o-20260325.htm"],
      ["Vanguard Portfolio Management", "8.72% of the shares", "2026-04-29", "726728/000210012126000671/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.49% of the shares", "2026-04-30", "726728/000210011926001034/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "6.5% of the shares", "2026-03-25", "726728/000072672826000021/o-20260325.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:LNG": {
    owners: [
      ["BlackRock", "7.63% of the shares", "2026-04-07", "3570/000119312526144572/d93921ddef14a.htm"],
      ["Vanguard", "5.28% of the shares", "2026-04-28", "3570/000210011926000013/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:WELL": {
    owners: [
      ["BlackRock", "9% of the shares", "2026-04-10", "766704/000076670426000014/well-20260409.htm"],
      ["Vanguard", "7.55% of the shares", "2026-04-30", "766704/000210011926001208/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard Portfolio Management", "6.01% of the shares", "2026-04-29", "766704/000210012126000778/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Capital International Investors", "5% of the shares", "2026-04-10", "766704/000076670426000014/well-20260409.htm"],
      ["State Street", "5% of the shares", "2026-04-10", "766704/000076670426000014/well-20260409.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:EQIX": {
    owners: [
      ["BlackRock Fund Advisors", "9.87% of the shares", "2026-04-02", "1101239/000110123926000073/eqix-20260401.htm"],
      ["Vanguard", "7.55% of the shares", "2026-04-29", "1101239/000210011926000449/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "6.30% of the shares", "2026-04-02", "1101239/000110123926000073/eqix-20260401.htm"],
      ["Vanguard Portfolio Management", "6.12% of the shares", "2026-04-29", "1101239/000210012126000289/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:AMT": {
    owners: [
      ["BlackRock", "9.23% of the shares", "2026-04-08", "1053507/000105350726000088/amt-20260406.htm"],
      ["Vanguard", "7.56% of the shares", "2026-04-29", "1053507/000210011926000148/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard Portfolio Management", "5.94% of the shares", "2026-04-28", "1053507/000210012126000094/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:CEG": {
    owners: [
      ["Vanguard", "6.39% of the shares", "2026-04-29", "1868275/000210011926000298/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:XEL": {
    owners: [
      ["BlackRock", "8.01% of the shares", "2026-04-07", "72903/000007290326000063/xel-20260406.htm"],
      ["Vanguard", "7.33% of the shares", "2026-04-29", "72903/000210011926000062/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.95% of the shares", "2026-04-07", "72903/000007290326000063/xel-20260406.htm"],
      ["Vanguard Portfolio Management", "5.58% of the shares", "2026-04-29", "72903/000210012126000764/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Capital Research Global Investors", "5.1% of the shares", "2026-11-13", "72903/000142284826000143/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ADI": {
    owners: [
      ["BlackRock", "8.9% of the shares", "2026-10-27", "6281/000201238326003874/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.47% of the shares", "2026-04-29", "6281/000210011926000100/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:STX": {
    owners: [
      ["Vanguard", "7.19% of the shares", "2026-09-08", "1137789/000113778926000207/stx-20260908.htm"],
      ["BlackRock", "5.70% of the shares", "2026-09-08", "1137789/000113778926000207/stx-20260908.htm"],
      ["Fidelity (FMR)", "5.1% of the shares", "2026-11-05", "1137789/000031506626002830/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:WDC": {
    owners: [
      ["Fidelity (FMR)", "9.2% of the shares", "2026-11-05", "106040/000031506626002892/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "8.5% of the shares", "2026-10-05", "106040/000162828026064909/wdc-20261005.htm"],
      ["Vanguard", "7.5% of the shares", "2026-10-05", "106040/000162828026064909/wdc-20261005.htm"],
      ["Capital World Investors", "6.3% of the shares", "2026-11-13", "106040/000142284926000212/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["JPMorgan Chase", "5.3% of the shares", "2026-10-05", "106040/000162828026064909/wdc-20261005.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:KLAC": {
    owners: [
      ["BlackRock", "8.8% of the shares", "2026-09-22", "319201/000119312526397898/d83268ddef14a.htm"],
      ["Vanguard", "7.5% of the shares", "2026-09-22", "319201/000119312526397898/d83268ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:APH": {
    owners: [
      ["BlackRock", "8.0% of the shares", "2026-04-08", "820313/000110465926040688/tm261344-1_def14a.htm"],
      ["Vanguard", "7.47% of the shares", "2026-04-29", "820313/000210011926000108/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Fidelity (FMR)", "5.7% of the shares", "2026-08-06", "820313/000031506626001935/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:MPWR": {
    owners: [
      ["BlackRock", "10.0% of the shares", "2026-04-30", "1280452/000143774926014084/mpwr20260403_def14a.htm"],
      ["Fidelity (FMR)", "9.1% of the shares", "2026-11-05", "1280452/000031506626002809/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.25% of the shares", "2026-04-30", "1280452/000210011926000862/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard Portfolio Management", "5.14% of the shares", "2026-04-29", "1280452/000210012126000474/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:LRCX": {
    owners: [
      ["BlackRock", "9.41% of the shares", "2026-09-24", "707549/000070754926000047/lrcx-20260924.htm"],
      ["Vanguard", "7.48% of the shares", "2026-09-24", "707549/000070754926000047/lrcx-20260924.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:MCHP": {
    owners: [
      ["BlackRock", "11.6% of the shares", "2026-10-27", "827054/000201238326003925/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.48% of the shares", "2026-07-06", "827054/000082705426000026/mchp-20260701.htm"],
      ["Vanguard Portfolio Management", "5.98% of the shares", "2026-07-06", "827054/000082705426000026/mchp-20260701.htm"],
      ["State Street", "5.10% of the shares", "2026-07-06", "827054/000082705426000026/mchp-20260701.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:LIN": {
    owners: [
      ["BlackRock", "7.91% of the shares", "2026-04-29", "1707925/000119312526192209/lin-20260429.htm"],
      ["Vanguard", "7.52% of the shares", "2026-04-30", "1707925/000210011926000687/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["The Capital Group", "5.01% of the shares", "2026-04-29", "1707925/000119312526192209/lin-20260429.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:HPE": {
    owners: [
      ["BlackRock", "8.9% of the shares", "2026-01-21", "1645590/000201238326000673/xslSCHEDULE_13G_X01/primary_doc.xml"],
      ["Vanguard", "7.52% of the shares", "2026-04-30", "1645590/000210011926000579/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard Portfolio Management", "5.58% of the shares", "2026-04-29", "1645590/000210012126000366/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.45% of the shares", "2026-02-11", "1645590/000164559026000019/hpe-20260210.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MPC": {
    owners: [
      ["State Street", "8.5% of the shares", "2026-03-16", "1510295/000151029526000023/mpc-20260316.htm"],
      ["BlackRock", "7.9% of the shares", "2026-10-27", "1510295/000201238326003815/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.52% of the shares", "2026-04-30", "1510295/000210011926000834/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard Portfolio Management", "5.35% of the shares", "2026-04-29", "1510295/000210012126000464/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:ETN": {
    owners: [
      ["Vanguard", "7.48% of the shares", "2026-04-28", "1551182/000210011926000028/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.04% of the shares", "2026-03-13", "1551182/000119312526105117/etn-20260312.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:PWR": {
    owners: [
      ["Vanguard", "7.45% of the shares", "2026-04-30", "1050915/000210011926001054/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.4% of the shares", "2026-04-10", "1050915/000119312526150293/d118470ddef14a.htm"],
      ["JPMorgan Chase", "5.1% of the shares", "2026-04-10", "1050915/000119312526150293/d118470ddef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:VLO": {
    owners: [
      ["Vanguard", "7.58% of the shares", "2026-04-30", "1035002/000210011926001202/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.30% of the shares", "2026-03-19", "1035002/000162828026019806/vlo-20260318.htm"],
      ["State Street", "6.68% of the shares", "2026-03-19", "1035002/000162828026019806/vlo-20260318.htm"],
      ["Vanguard Portfolio Management", "5.01% of the shares", "2026-07-31", "1035002/000210012126000972/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:REGN": {
    owners: [
      ["Leonard S. Schleifer", "95.0% of the Class A shares", "2026-04-24", "872589/000130817926000340/regn-20260424.htm"],
      ["BlackRock", "8.4% of the common shares", "2026-04-24", "872589/000130817926000340/regn-20260424.htm"],
      ["Vanguard", "7.37% of the common shares", "2026-04-30", "872589/000210011926001017/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Capital World Investors", "5.0% of the common shares", "2026-04-24", "872589/000130817926000340/regn-20260424.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:PSX": {
    owners: [
      ["BlackRock", "8.73% of the shares", "2026-04-02", "1534701/000153470126000010/psx-20260401.htm"],
      ["Vanguard", "7.52% of the shares", "2026-04-30", "1534701/000210011926000935/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "7.33% of the shares", "2026-04-02", "1534701/000153470126000010/psx-20260401.htm"],
      ["Vanguard Portfolio Management", "5.53% of the shares", "2026-04-29", "1534701/000210012126000569/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:HLT": {
    owners: [
      ["Vanguard", "7.49% of the shares", "2026-04-30", "1585689/000210011926000633/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.3% of the shares", "2026-10-27", "1585689/000201238326003791/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Fidelity (FMR)", "5.2% of the shares", "2026-05-06", "1585689/000031506626001215/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MDT": {
    owners: [
      ["BlackRock", "8.72% of the shares", "2026-08-17", "1613103/000161310326000010/mdt-20260816.htm"],
      ["Vanguard", "7.51% of the shares", "2026-04-28", "1613103/000210011926000037/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["State Street", "5.2% of the shares", "2026-11-10", "1613103/000009375126000692/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    stakes: [
      ["Orchestra BioMed", "17.8% of the shares", "2026-02-27", "1613103/000143774926006100/xslSCHEDULE_13G_X01/primary_doc.xml"],
      ["Anteris Technologies", "16.2% of the shares", "2026-01-29", "1613103/000143774926002429/xslSCHEDULE_13D_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:GLW": {
    owners: [
      ["Samsung Display", "7.93% of the shares", "2026-03-20", "24741/000120677426000148/glw4500541-def14a.htm"],
      ["BlackRock", "7.02% of the shares", "2026-03-20", "24741/000120677426000148/glw4500541-def14a.htm"],
      ["Vanguard", "6.77% of the shares", "2026-04-29", "24741/000210011926000354/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:SYK": {
    owners: [
      ["Vanguard", "6.73% of the shares", "2026-04-30", "310764/000210011926001114/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.5% of the shares", "2026-03-23", "310764/000031076426000013/syk-20260323.htm"],
      ["John W. Brown", "5.2% of the shares", "2026-03-23", "310764/000031076426000013/syk-20260323.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:VRT": {
    owners: [
      ["Vanguard", "7.48% of the shares", "2026-04-30", "1674101/000210011926001190/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.8% of the shares", "2026-10-27", "1674101/000201238326003859/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:NXPI": {
    owners: [
      ["BlackRock", "8.2% of the shares", "2026-04-24", "1413447/000201238326001428/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["JPMorgan Chase", "6.6% of the shares", "2026-07-27", "1413447/000001961726000314/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:SNPS": {
    owners: [
      ["Vanguard", "7.48% of the shares", "2026-04-30", "883241/000210011926001121/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.2% of the shares", "2026-02-19", "883241/000088324126000007/snps-20260219.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:LSCC": {
    owners: [
      ["BlackRock", "10.0% of the shares", "2026-03-18", "855658/000114036126010150/ny20060701x1_def14a.htm"],
      ["T. Rowe Price Associates", "7.8% of the shares", "2026-11-16", "855658/000008025526000677/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard Portfolio Management", "5.43% of the shares", "2026-04-29", "855658/000210012126000444/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "5.25% of the shares", "2026-04-30", "855658/000210011926000714/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:IONQ": {
    owners: [
      ["Morgan Stanley", "5.6% of the shares", "2026-08-13", "1824920/000089542126000247/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "5.21% of the shares", "2026-10-30", "1824920/000210011926001617/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    stakes: [
      ["Horizon Quantum", "13.3% of the Class A shares", "2026-04-01", "1824920/000095014226001035/xslSCHEDULE_13D_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:COHR": {
    owners: [
      ["Vanguard", "7.1% of the shares", "2026-10-09", "820318/000110465926114847/tm264288-6_def14a.htm"],
      ["BlackRock", "6.6% of the shares", "2026-10-09", "820318/000110465926114847/tm264288-6_def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:TTWO": {
    owners: [
      ["Vanguard", "7.02% of the shares", "2026-07-27", "946581/000162828026049813/ttwo-20260727.htm"],
      ["BlackRock", "6.81% of the shares", "2026-07-27", "946581/000162828026049813/ttwo-20260727.htm"],
      ["State Street", "6.43% of the shares", "2026-07-27", "946581/000162828026049813/ttwo-20260727.htm"],
      ["Public Investment Fund of Saudi Arabia", "6.10% of the shares", "2026-07-27", "946581/000162828026049813/ttwo-20260727.htm"],
      ["Vanguard Portfolio Management", "5.13% of the shares", "2026-10-30", "946581/000210012126001132/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:BE": {
    owners: [
      ["BlackRock", "7.5% of the shares", "2026-10-27", "1664703/000201238326003880/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.39% of the shares", "2026-10-30", "1664703/000210011926001546/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Ameriprise Financial", "6.4% of the shares", "2026-08-14", "1664703/000119312526350807/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MOD": {
    owners: [
      ["Vanguard", "5.2% of the shares", "2026-10-13", "67347/000110465926115309/mod-20261113xdef14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ALAB": {
    owners: [
      ["Fidelity (FMR)", "9.1% of the shares", "2026-10-07", "1736297/000031506626002348/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.4% of the shares", "2026-07-27", "1736297/000201238326002189/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:MELI": {
    owners: [
      ["Galperin Trust", "6.7% of the shares", "2026-06-18", "1099590/000143774926021169/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["Baillie Gifford", "6.4% of the shares", "2026-05-06", "1099590/000108887526000027/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Capital Research Global Investors", "5.4% of the shares", "2026-05-14", "1099590/000142284826000061/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:CIEN": {
    owners: [
      ["Fidelity (FMR)", "13.5% of the shares", "2026-08-06", "936395/000031506626001963/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "8.0% of the shares", "2026-04-24", "936395/000201238326001485/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "7.47% of the shares", "2026-04-29", "936395/000210011926000333/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard Portfolio Management", "5.22% of the shares", "2026-04-29", "936395/000210012126000185/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:MSTR": {
    owners: [
      ["Michael J. Saylor", "32.9% of the votes", "2026-10-05", "1050446/000119312526413159/d503578ddef14a.htm"],
      ["Capital International Investors", "7.9% of the Class A shares", "2026-10-05", "1050446/000119312526413159/d503578ddef14a.htm"],
      ["Jane Street", "5.3% of the Class A shares", "2026-12-04", "1050446/000159588826000175/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:LITE": {
    owners: [
      ["Vanguard", "5.8% of the shares", "2026-10-06", "1633978/000130817926000420/lite2026-def14a.htm"],
      ["BlackRock", "5.8% of the shares", "2026-10-06", "1633978/000130817926000420/lite2026-def14a.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:AAL": {
    owners: [
      ["PRIMECAP Management", "10.46% of the shares", "2026-06-05", "6201/000076321226000022/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "9.4% of the shares", "2026-10-27", "6201/000201238326003752/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "5.11% of the shares", "2026-04-29", "6201/000210011926000153/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    stakes: [
      ["Republic Airways", "20.8% of the shares", "2025-12-19", "6201/000119312525326955/xslSCHEDULE_13D_X01/primary_doc.xml"],
      ["Azul", "7.9% of the shares", "2026-10-26", "6201/000119312526431999/xslSCHEDULE_13D_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:FDX": {
    owners: [
      ["Vanguard", "6.81% of the shares", "2026-08-17", "1048911/000110465926097836/tm2531093-3_def14a.htm"],
      ["BlackRock", "6.55% of the shares", "2026-08-17", "1048911/000110465926097836/tm2531093-3_def14a.htm"],
      ["Estate of Frederick W. Smith", "5.96% of the shares", "2026-08-17", "1048911/000110465926097836/tm2531093-3_def14a.htm"],
    ],
    stakes: [
      ["FedEx Freight", "19.9% of the shares", "2026-08-07", "1048911/000110465926092744/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:FAST": {
    owners: [
      ["BlackRock", "8.02% of the shares", "2026-02-25", "815556/000081555626000017/fast-20260225.htm"],
      ["Vanguard", "7.51% of the shares", "2026-04-29", "815556/000210011926000513/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard Portfolio Management", "5.63% of the shares", "2026-04-29", "815556/000210012126000287/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:MCK": {
    owners: [
      ["BlackRock", "7.9% of the shares", "2026-06-12", "927653/000092765326000169/mck-20260612.htm"],
      ["Vanguard", "7.8% of the shares", "2026-06-12", "927653/000092765326000169/mck-20260612.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:TGT": {
    owners: [
      ["State Street", "7.9% of the shares", "2026-04-27", "27419/000162828026027508/tgt-20260426.htm"],
      ["Vanguard", "7.51% of the shares", "2026-04-30", "27419/000210011926001095/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "7.2% of the shares", "2026-04-27", "27419/000162828026027508/tgt-20260426.htm"],
      ["Fidelity (FMR)", "5.4% of the shares", "2026-08-06", "27419/000031506626002137/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:TSM": {
    owners: [
      ["National Development Fund (Taiwan's government)", "6.38% of the shares", "2026-04-16", "1046179/000162828026025362/tsm-20251231.htm"],
      ["BlackRock", "5.1% of the shares", "2026-10-27", "1046179/000201238326003352/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:BABA": {
    owners: [
      ["Joseph Tsai", "1.5% of the shares", "2026-05-20", "1577552/000119312526231755/baba-20260331.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ASML": {
    owners: [
      ["BlackRock", "6.83% of the shares", "2026-02-25", "937966/000162828026011378/asml-20251231.htm"],
      ["Capital Research and Management", "5.09% of the shares", "2026-02-25", "937966/000162828026011378/asml-20251231.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:ARM": {
    owners: [
      ["SoftBank", "86.4% of the shares", "2026-05-26", "1973239/000197323926000097/arm-20260331.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:NU": {
    owners: [
      ["David Vélez", "74.4% of the votes", "2026-04-08", "1691493/000129281426002166/nuform20f_2025.htm"],
      ["BlackRock", "8.4% of the Class A shares", "2026-04-24", "1691493/000201238326001425/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Baillie Gifford", "5.99% of the Class A shares", "2026-08-03", "1691493/000108887526000050/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:NBIS": {
    owners: [
      ["Arkady Volozh", "51.62% of the votes", "2026-04-30", "1513845/000110465926052948/nbis-20251231x20f.htm"],
      ["Nvidia", "9.3% of the Class A shares", "2026-07-20", "1513845/000104581026000062/xslSCHEDULE_13G_X01/primary_doc.xml"],
      ["Jane Street", "5.8% of the Class A shares", "2026-12-02", "1513845/000159588826000174/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Goldman Sachs", "5.1% of the Class A shares", "2026-10-07", "1513845/000088698226000526/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:SPOT": {
    owners: [
      ["Martin Lorentzon", "40.5% of the votes", "2026-02-10", "1639920/000162828026006874/ck0001639920-20251231.htm"],
      ["Daniel Ek", "28.8% of the votes", "2026-02-10", "1639920/000162828026006874/ck0001639920-20251231.htm"],
      ["Tencent", "8.1% of the shares", "2026-02-10", "1639920/000162828026006874/ck0001639920-20251231.htm"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:PDD": {
    owners: [
      ["Zheng Huang", "24.8% of the shares", "2026-04-29", "1737806/000110465926050727/pdd-20251231x20f.htm"],
      ["Tencent", "13.8% of the shares", "2026-04-29", "1737806/000110465926050727/pdd-20251231x20f.htm"],
      ["PDD Partnership", "6.5% of the shares", "2026-04-29", "1737806/000110465926050727/pdd-20251231x20f.htm"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:NIO": {
    owners: [
      ["Bin Li", "34.0% of the votes", "2026-04-10", "1736541/000110465926041765/nio-20251231x20f.htm"],
      ["CYVN (Abu Dhabi)", "17.9% of the Class A shares", "2026-12-03", "1736541/000110465926134376/xslSCHEDULE_13D_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:H": {
    owners: [
      ["The Pritzker family", "89.0% of the votes", "2026-02-13", "1468174/000146817426000007/h-20251231.htm"],
      ["Baron Capital", "17.74% of the Class A shares", "2026-08-14", "1468174/000101791826000059/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Principal", "9.4% of the Class A shares", "2026-10-29", "1468174/000076973426000054/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Wellington", "6.9% of the Class A shares", "2026-08-13", "1468174/000090221926000245/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "5.05% of the Class A shares", "2026-04-30", "1468174/000210011926000613/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:CBRS": {
    owners: [
      ["Fidelity (FMR)", "17.8% of the Class A shares", "2026-11-05", "2021728/000031506626002909/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Andrew Feldman", "9.2% of the Class A shares", "2026-08-14", "2021728/000149315226038435/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Atreides", "8.4% of the Class A shares", "2026-11-16", "2021728/000177781326000011/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Foundation Capital", "8.1% of the Class A shares", "2026-11-12", "2021728/000164507626000007/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NYSE:G": {
    owners: [
      ["BlackRock", "9.33% of the shares", "2026-03-11", "1398659/000114036126008973/ny20066229x771_def14a.htm"],
      ["Nalanda India Equity Fund", "7.74% of the shares", "2026-03-11", "1398659/000114036126008973/ny20066229x771_def14a.htm"],
      ["Vanguard Portfolio Management", "6.14% of the shares", "2026-07-31", "1398659/000210012126000878/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Fidelity (FMR)", "6.1% of the shares", "2026-07-08", "1398659/000031506626001458/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Vanguard", "5.10% of the shares", "2026-04-29", "1398659/000210011926000503/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "NASDAQ:IREN": {
    owners: [
      ["Daniel Roberts", "19.76% of the votes", "2026-10-13", "1878848/000114036126039451/ny20078226x1_def14a.htm"],
      ["William Roberts", "19.76% of the votes", "2026-10-13", "1878848/000114036126039451/ny20078226x1_def14a.htm"],
      ["Goldman Sachs", "7.2% of the shares", "2026-11-10", "1878848/000088698226000620/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Jane Street", "6.5% of the shares", "2026-11-18", "1878848/000159588826000170/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Citadel Securities", "5.9% of the shares", "2026-11-19", "1878848/000110465926130230/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["Susquehanna", "5.0% of the shares", "2026-11-16", "1878848/000144658026000110/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:FNV": {
    owners: [
      ["Fidelity (FMR)", "11.2% of the shares", "2026-05-06", "1456346/000031506626001194/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BlackRock", "6.2% of the shares", "2026-10-27", "1456346/000201238326003722/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:WPM": {
    owners: [
      ["BlackRock", "6.3% of the shares", "2025-04-23", "1323404/000205211325001416/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:FSV": {
    owners: [
      ["Orbis", "9.8% of the shares", "2026-11-16", "1637810/000094059426000081/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["1832 Asset Management (Scotiabank)", "5.01% of the shares", "2026-10-21", "1637810/000094438826000014/xslSCHEDULE_13G_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:EMA": {
    owners: [
      ["BlackRock", "8.0% of the shares", "2026-10-27", "1127248/000201238326003721/xslSCHEDULE_13G_X02/primary_doc.xml"],
      ["BMO", "5.27% of the shares", "2025-08-06", "1127248/000108514625004574/xslSCHEDULE_13G_X01/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
  "TSX:BN": {
    stakes: [
      ["Brookfield Asset Management", "72.8% of the Class A shares", "2026-04-06", "1001085/000110465926040030/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["Brookfield Business Corporation", "69.0% of the Class A shares", "2026-04-08", "1001085/000110465926041056/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["Brookfield Renewable", "47.1% of the Class A shares", "2026-12-23", "2161815/000110465926140593/xslSCHEDULE_13D_X02/primary_doc.xml"],
      ["Brookfield Infrastructure", "26.4% of the Class A shares", "2026-11-23", "1001085/000110465926131062/xslSCHEDULE_13D_X02/primary_doc.xml"],
    ],
    checked: "2027-01-02",
  },
};
