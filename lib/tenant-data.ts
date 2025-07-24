export interface Tenant {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  propertyId: number
  propertyTitle: string
  rentAmount: number
  deposit: number
  leaseStart: string
  leaseEnd: string
  status: "active" | "pending" | "terminated"
  avatar?: string
}

export interface Payment {
  id: string
  tenantId: string
  amount: number
  dueDate: string
  paidDate?: string
  status: "paid" | "pending" | "overdue"
  type: "rent" | "charges" | "deposit"
  month: string
  receiptSent: boolean
  receiptUrl?: string
}

export interface Document {
  id: string
  tenantId: string
  name: string
  type: "lease" | "receipt" | "notice" | "inventory"
  url: string
  uploadDate: string
  size: string
}

export interface Maintenance {
  id: string
  tenantId: string
  title: string
  description: string
  status: "pending" | "in-progress" | "completed"
  priority: "low" | "medium" | "high"
  reportDate: string
  completedDate?: string
  cost?: number
}

// Données de démonstration
export const tenants: Tenant[] = [
  {
    id: "tenant-1",
    firstName: "Marie",
    lastName: "Dubois",
    email: "marie.dubois@email.com",
    phone: "06 12 34 56 78",
    propertyId: 1,
    propertyTitle: "Appartement moderne centre-ville",
    rentAmount: 1200,
    deposit: 2400,
    leaseStart: "2024-01-01",
    leaseEnd: "2024-12-31",
    status: "active",
  },
  {
    id: "tenant-2",
    firstName: "Pierre",
    lastName: "Martin",
    email: "pierre.martin@email.com",
    phone: "06 98 76 54 32",
    propertyId: 2,
    propertyTitle: "Maison avec jardin",
    rentAmount: 1800,
    deposit: 3600,
    leaseStart: "2023-09-01",
    leaseEnd: "2024-08-31",
    status: "active",
  },
]

export const payments: Payment[] = [
  {
    id: "payment-1",
    tenantId: "tenant-1",
    amount: 1200,
    dueDate: "2024-01-01",
    paidDate: "2023-12-28",
    status: "paid",
    type: "rent",
    month: "Janvier 2024",
    receiptSent: true,
    receiptUrl: "/receipts/receipt-jan-2024.pdf",
  },
  {
    id: "payment-2",
    tenantId: "tenant-1",
    amount: 1200,
    dueDate: "2024-02-01",
    paidDate: "2024-01-30",
    status: "paid",
    type: "rent",
    month: "Février 2024",
    receiptSent: true,
    receiptUrl: "/receipts/receipt-feb-2024.pdf",
  },
  {
    id: "payment-3",
    tenantId: "tenant-1",
    amount: 1200,
    dueDate: "2024-03-01",
    status: "pending",
    type: "rent",
    month: "Mars 2024",
    receiptSent: false,
  },
  {
    id: "payment-4",
    tenantId: "tenant-2",
    amount: 1800,
    dueDate: "2024-01-01",
    paidDate: "2024-01-02",
    status: "paid",
    type: "rent",
    month: "Janvier 2024",
    receiptSent: true,
    receiptUrl: "/receipts/receipt-jan-2024-house.pdf",
  },
  {
    id: "payment-5",
    tenantId: "tenant-2",
    amount: 1800,
    dueDate: "2024-02-01",
    status: "overdue",
    type: "rent",
    month: "Février 2024",
    receiptSent: false,
  },
]

export const documents: Document[] = [
  {
    id: "doc-1",
    tenantId: "tenant-1",
    name: "Contrat de bail",
    type: "lease",
    url: "/documents/lease-marie-dubois.pdf",
    uploadDate: "2023-12-15",
    size: "2.4 MB",
  },
  {
    id: "doc-2",
    tenantId: "tenant-1",
    name: "État des lieux d'entrée",
    type: "inventory",
    url: "/documents/inventory-marie-dubois.pdf",
    uploadDate: "2023-12-20",
    size: "1.8 MB",
  },
]

export const maintenanceRequests: Maintenance[] = [
  {
    id: "maint-1",
    tenantId: "tenant-1",
    title: "Fuite robinet cuisine",
    description: "Le robinet de la cuisine goutte depuis plusieurs jours",
    status: "pending",
    priority: "medium",
    reportDate: "2024-02-15",
  },
  {
    id: "maint-2",
    tenantId: "tenant-2",
    title: "Chauffage défaillant",
    description: "Le chauffage ne fonctionne plus dans le salon",
    status: "in-progress",
    priority: "high",
    reportDate: "2024-02-10",
  },
]

// Fonctions utilitaires
export function getTenantById(id: string): Tenant | undefined {
  return tenants.find((tenant) => tenant.id === id)
}

export function getPaymentsByTenantId(tenantId: string): Payment[] {
  return payments.filter((payment) => payment.tenantId === tenantId)
}

export function getDocumentsByTenantId(tenantId: string): Document[] {
  return documents.filter((doc) => doc.tenantId === tenantId)
}

export function getMaintenanceByTenantId(tenantId: string): Maintenance[] {
  return maintenanceRequests.filter((req) => req.tenantId === tenantId)
}

export function authenticateTenant(email: string, password: string): Tenant {
  // DEV: Auth totalement permissive, accepte tout email/mdp
  return {
    id: "tenant-dev",
    firstName: email.split("@")[0] || "Locataire",
    lastName: "Test",
    email,
    phone: "",
    propertyId: 0,
    propertyTitle: "",
    rentAmount: 0,
    deposit: 0,
    leaseStart: "",
    leaseEnd: "",
    status: "active",
    avatar: undefined,
  }
}
