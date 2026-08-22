import { DashboardCase } from "@/lib/types";

export const dashboardCases: DashboardCase[] = [
  {
    challan: {
      id: "challan-hero",
      challanNumber: "CHL-28491",
      vehicleNumber: "RJ14XX1234",
      vehicleClass: "Bus",
      offence: "Wrong Parking",
      amount: 2000,
      date: "2026-08-18",
      time: "10:42",
      location: "Jaipur, Tonk Road",
      status: "Disputed",
      paymentStatus: "Not initiated",
      authority: "Jaipur Traffic Police",
      summary: "Vehicle class mismatch detected before payment.",
      dataConsistencyScore: 7,
      issueDetected: "The challan lists the vehicle as a Bus, while the vehicle record identifies it as a Motor Car."
    },
    vehicle: {
      id: "vehicle-hero",
      registrationNumber: "RJ14XX1234",
      vehicleClass: "Motor Car",
      make: "Hyundai",
      model: "i20",
      fuelType: "Petrol",
      state: "Rajasthan",
      registrationStatus: "Active"
    },
    verification: [
      {
        label: "Registration",
        status: "match",
        detail: "The registration number matches the vehicle record."
      },
      {
        label: "Vehicle class",
        status: "mismatch",
        detail: "Challan says Bus, but the vehicle record says Motor Car."
      },
      {
        label: "Offence",
        status: "match",
        detail: "The offence is recognized and formatted correctly."
      },
      {
        label: "Evidence",
        status: "review",
        detail: "RC upload recommended to support classification."
      }
    ],
    nextAction: "Review the mismatch, attach supporting documents, and submit the dispute."
  },
  {
    challan: {
      id: "challan-correct",
      challanNumber: "CHL-30517",
      vehicleNumber: "DL8CAF7781",
      vehicleClass: "Motor Car",
      offence: "No Parking Zone",
      amount: 800,
      date: "2026-08-15",
      time: "18:05",
      location: "New Delhi, Connaught Place",
      status: "Paid",
      paymentStatus: "Successful",
      authority: "Delhi Traffic Police",
      summary: "No obvious inconsistency found.",
      dataConsistencyScore: 10
    },
    vehicle: {
      id: "vehicle-correct",
      registrationNumber: "DL8CAF7781",
      vehicleClass: "Motor Car",
      make: "Maruti Suzuki",
      model: "Baleno",
      fuelType: "Petrol",
      state: "Delhi",
      registrationStatus: "Active"
    },
    verification: [
      {
        label: "Registration",
        status: "match",
        detail: "Registration number matches."
      },
      {
        label: "Vehicle class",
        status: "match",
        detail: "Vehicle class matches the vehicle record."
      },
      {
        label: "Offence",
        status: "match",
        detail: "Offence details are complete."
      },
      {
        label: "Payment",
        status: "match",
        detail: "Payment status is marked successful."
      }
    ],
    nextAction: "No obvious data issue detected. This challan can be treated as paid."
  },
  {
    challan: {
      id: "challan-pending-payment",
      challanNumber: "CHL-30902",
      vehicleNumber: "MH12AB4482",
      vehicleClass: "Motor Car",
      offence: "Signal Jump",
      amount: 1500,
      date: "2026-08-16",
      time: "09:15",
      location: "Pune, FC Road",
      status: "Resolved",
      paymentStatus: "Pending",
      authority: "Pune Traffic Police",
      summary: "Payment record mismatch between receipt and portal status.",
      dataConsistencyScore: 8,
      issueDetected: "The payment provider shows success, but the challan portal still shows pending."
    },
    vehicle: {
      id: "vehicle-payment",
      registrationNumber: "MH12AB4482",
      vehicleClass: "Motor Car",
      make: "Tata",
      model: "Nexon",
      fuelType: "Petrol",
      state: "Maharashtra",
      registrationStatus: "Active"
    },
    verification: [
      {
        label: "Registration",
        status: "match",
        detail: "Registration number matches."
      },
      {
        label: "Vehicle class",
        status: "match",
        detail: "Vehicle class matches."
      },
      {
        label: "Payment",
        status: "review",
        detail: "Portal and receipt status do not agree."
      },
      {
        label: "Evidence",
        status: "match",
        detail: "Receipt attached in the synthetic record."
      }
    ],
    nextAction: "Use the payment receipt to request a status correction."
  }
];

export const heroTimeline = [
  {
    label: "Submitted",
    timestamp: "22 Aug 2026, 11:42 AM",
    description: "Your dispute was submitted to the prototype authority workflow.",
    state: "complete"
  },
  {
    label: "Evidence received",
    timestamp: "22 Aug 2026, 11:43 AM",
    description: "The RC and challan image were attached to the case.",
    state: "complete"
  },
  {
    label: "Forwarded for review",
    timestamp: "22 Aug 2026, 11:44 AM",
    description: "The case was routed to the issuing authority for review.",
    state: "complete"
  },
  {
    label: "Authority review",
    timestamp: "In progress",
    description: "No action is needed right now. The authority is reviewing the mismatch.",
    state: "current"
  },
  {
    label: "Decision",
    timestamp: "Pending",
    description: "A final response will appear here once the review is complete.",
    state: "upcoming"
  }
] as const;
