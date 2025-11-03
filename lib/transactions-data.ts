export function generateTransactionsData() {
  const transactions = []
  const today = new Date()
  const startDate = new Date(today.getFullYear(), today.getMonth(), 1)

  const civilEngineerTransactions = [
    // Project Income
    {
      description: "Client Payment – Bridge Retrofit Project",
      type: "credit",
      category: "Project Income",
      amount: 48200.0,
    },
    {
      description: "Client Payment – Rotterdam Office Tower Design",
      type: "credit",
      category: "Project Income",
      amount: 23000.0,
    },
    {
      description: "Client Payment – Residential Foundation Assessment",
      type: "credit",
      category: "Consultation Fee",
      amount: 1800.0,
    },
    {
      description: "Client Payment – Boston Seawall Survey",
      type: "credit",
      category: "Consultation Fee",
      amount: 6200.0,
    },
    {
      description: "Client Payment – Highway Slope Stabilization",
      type: "credit",
      category: "Project Income",
      amount: 37800.0,
    },
    {
      description: "Client Payment – Utrecht Parking Garage Design",
      type: "credit",
      category: "Project Income",
      amount: 19200.0,
    },
    {
      description: "Advance Payment – New Highway Drainage Project",
      type: "credit",
      category: "Project Advance",
      amount: 15000.0,
    },

    // Material Costs
    {
      description: "Purchase – Structural Steel (ArcelorMittal BV)",
      type: "debit",
      category: "Material Cost",
      amount: 8600.5,
    },
    {
      description: "Purchase – Rebar and Formwork (Van der Valk Bouwmaterialen)",
      type: "debit",
      category: "Material Cost",
      amount: 5200.75,
    },
    {
      description: "Material Delivery – Concrete Blocks (CEMEX Europe)",
      type: "debit",
      category: "Material Cost",
      amount: 2740.0,
    },

    // Software & Tools
    {
      description: "AutoCAD & Revit Subscription (Autodesk US)",
      type: "debit",
      category: "Software/Tools",
      amount: 289.0,
    },
    {
      description: "Payment – Structural Analysis Software (CSI SAP2000)",
      type: "debit",
      category: "Software/Tools",
      amount: 395.0,
    },

    // Labor & Subcontractors
    {
      description: "Contractor Payment – Concrete Finishing Crew",
      type: "debit",
      category: "Labor & Subcontractors",
      amount: 3450.0,
    },
    {
      description: "Vendor Payment – Electrical Subcontractor (Hansen Power Systems)",
      type: "debit",
      category: "Subcontractors",
      amount: 4100.0,
    },
    {
      description: "Payment – Steel Detailing Service (Subcontract)",
      type: "debit",
      category: "Professional Services",
      amount: 2100.0,
    },

    // Professional Services
    {
      description: "Consulting Fee – Wind Load Verification (TNO Labs NL)",
      type: "debit",
      category: "Professional Services",
      amount: 1200.0,
    },

    // Operations
    { description: "Fuel & Site Logistics (Shell Rotterdam)", type: "debit", category: "Operations", amount: 425.6 },

    // Equipment Rental
    {
      description: "Site Equipment Rental – Scaffolding & Crane (Boels Rental)",
      type: "debit",
      category: "Equipment Rental",
      amount: 2600.0,
    },

    // Surveying
    {
      description: "Payment – Drone Survey Mapping (GeoTech Imaging NL)",
      type: "debit",
      category: "Surveying",
      amount: 750.0,
    },

    // Permits & Licensing
    {
      description: "Government Permit – Structural Reinforcement Approval",
      type: "debit",
      category: "Permits & Licensing",
      amount: 310.0,
    },

    // Insurance
    {
      description: "Insurance Premium – Professional Liability (Aon NL)",
      type: "debit",
      category: "Insurance",
      amount: 650.0,
    },

    // Payroll
    { description: "Payment – Civil Engineering Intern Stipend", type: "debit", category: "Payroll", amount: 850.0 },

    // Office Expense
    {
      description: "Office Furniture & Desk Setup (IKEA Delft)",
      type: "debit",
      category: "Office Expense",
      amount: 940.0,
    },

    // Overhead
    { description: "Office Rent – Delft Workspace", type: "debit", category: "Overhead", amount: 1350.0 },

    // Expense Reimbursement
    {
      description: "Reimbursement – Travel to Utrecht Project Site",
      type: "credit",
      category: "Expense Reimbursement",
      amount: 340.0,
    },

    // Professional Dues
    {
      description: "Membership Renewal – American Society of Civil Engineers (ASCE)",
      type: "debit",
      category: "Professional Dues",
      amount: 220.0,
    },

    // Equipment Purchase
    {
      description: "Purchase – Concrete Mixer (Volvo Equipment US)",
      type: "debit",
      category: "Equipment Purchase",
      amount: 14500.0,
    },

    // Travel & Accommodation
    {
      description: "Travel – Hotel & Meals (Amsterdam Site Visit)",
      type: "debit",
      category: "Travel & Accommodation",
      amount: 620.0,
    },

    // Tax Payment
    { description: "Tax Remittance – Quarterly Estimated Tax", type: "debit", category: "Tax Payment", amount: 4800.0 },

    // Utilities
    {
      description: "Utilities – Office Electricity and Internet (KPN NL)",
      type: "debit",
      category: "Utilities",
      amount: 210.0,
    },

    {
      description: "Purchase – Ring Security System",
      type: "debit",
      category: "Equipment Purchase",
      amount: 19700.0,
      brand: "Ring",
      logo: "🔔",
    },
    {
      description: "Purchase – Amazon Equipment & Tools",
      type: "debit",
      category: "Equipment Purchase",
      amount: 2640.0,
      brand: "Amazon",
      logo: "📦",
    },
    {
      description: "Flight Booking Payment – Business Travel",
      type: "debit",
      category: "Travel & Accommodation",
      amount: 2884.0,
      brand: "Flight",
      logo: "✈️",
    },
    {
      description: "Phone Repair Service",
      type: "debit",
      category: "Office Expense",
      amount: 86.0,
      brand: "Phone Repair",
      logo: "📱",
    },
  ]

  let id = 1
  for (let d = new Date(startDate); d <= today; d.setDate(d.getDate() + 1)) {
    const numTransactions = Math.floor(Math.random() * 8) + 15 // 15-22 transactions per day
    for (let i = 0; i < numTransactions; i++) {
      const tx = civilEngineerTransactions[Math.floor(Math.random() * civilEngineerTransactions.length)]
      const isIncome = tx.type === "credit"
      const amount = isIncome ? tx.amount : -tx.amount

      const daysAgo = Math.floor(Math.random() * 2) + 1
      const txDate = new Date(today)
      txDate.setDate(txDate.getDate() - daysAgo)

      transactions.push({
        id: id++,
        title: tx.description.split(" – ")[0],
        description: tx.description,
        amount, // Now a number instead of string
        date: txDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        fullDate: txDate,
        time: `${Math.floor(Math.random() * 12) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")}${Math.random() > 0.5 ? "AM" : "PM"}`,
        status: "Completed",
        type: isIncome ? "Income" : "Purchase",
        icon: tx.category.toLowerCase().replace(/[^a-z]/g, ""),
        category: tx.category,
        brand: tx.brand || null,
        logo: tx.logo || null,
      })
    }
  }

  return transactions.reverse()
}

export function getTodayTransactions(transactions: any[]) {
  const today = new Date()
  return transactions.filter((t) => {
    const txDate = new Date(t.fullDate)
    return txDate.toDateString() === today.toDateString()
  })
}

export function getFirstFiveTransactions(transactions: any[]) {
  return getTodayTransactions(transactions).slice(0, 5)
}

export function getWeekTransactions(transactions: any[]) {
  const today = new Date()
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
  return transactions.filter((t) => {
    const txDate = new Date(t.fullDate)
    return txDate >= weekAgo && txDate <= today
  })
}

export function getMonthTransactions(transactions: any[]) {
  const today = new Date()
  return transactions.filter((t) => {
    const txDate = new Date(t.fullDate)
    return txDate.getMonth() === today.getMonth() && txDate.getFullYear() === today.getFullYear()
  })
}

export function getYearTransactions(transactions: any[]) {
  const today = new Date()
  return transactions.filter((t) => {
    const txDate = new Date(t.fullDate)
    return txDate.getFullYear() === today.getFullYear()
  })
}
