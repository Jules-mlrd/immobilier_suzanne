import { tenants, payments, maintenanceRequests } from "./tenant-data"
import { properties } from "./properties-data"

export interface AdminUser {
  id: string
  email: string
  name: string
  role: "admin" | "manager"
  avatar?: string
}

export interface DashboardStats {
  totalTenants: number
  activeTenants: number
  totalRevenue: number
  monthlyRevenue: number
  overduePayments: number
  pendingMaintenance: number
  occupancyRate: number
  averageRent: number
}

export interface RevenueData {
  month: string
  revenue: number
  payments: number
}

// Données de démonstration pour l'admin
export const adminUsers: AdminUser[] = [
  {
    id: "admin-1",
    email: "admin@immobilier-premium.fr",
    name: "Nicolas Suzanne",
    role: "admin",
  },
  {
    id: "manager-1",
    email: "manager@immobilier-premium.fr",
    name: "Nicolas Suzanne",
    role: "manager",
  },
]

// Données de revenus pour les graphiques
export const revenueData: RevenueData[] = [
  { month: "Jan", revenue: 15600, payments: 13 },
  { month: "Fév", revenue: 18200, payments: 15 },
  { month: "Mar", revenue: 16800, payments: 14 },
  { month: "Avr", revenue: 19400, payments: 16 },
  { month: "Mai", revenue: 17200, payments: 14 },
  { month: "Jun", revenue: 20100, payments: 17 },
]

// Fonctions utilitaires pour l'admin
export function authenticateAdmin(email: string, password: string): AdminUser | null {
  const admin = adminUsers.find((a) => a.email === email)
  if (admin && password === "admin123") {
    return admin
  }
  return null
}

export function getDashboardStats(): DashboardStats {
  const totalTenants = tenants.length
  const activeTenants = tenants.filter((t) => t.status === "active").length
  const totalRevenue = payments.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0)
  const currentMonth = new Date().getMonth()
  const monthlyRevenue = payments
    .filter((p) => p.status === "paid" && new Date(p.paidDate || "").getMonth() === currentMonth)
    .reduce((sum, p) => sum + p.amount, 0)
  const overduePayments = payments.filter((p) => p.status === "overdue").length
  const pendingMaintenance = maintenanceRequests.filter((m) => m.status === "pending").length
  const occupancyRate = (activeTenants / properties.length) * 100
  const averageRent = tenants.reduce((sum, t) => sum + t.rentAmount, 0) / tenants.length

  return {
    totalTenants,
    activeTenants,
    totalRevenue,
    monthlyRevenue,
    overduePayments,
    pendingMaintenance,
    occupancyRate,
    averageRent,
  }
}

export function getTenantsWithPaymentStatus() {
  return tenants.map((tenant) => {
    const tenantPayments = payments.filter((p) => p.tenantId === tenant.id)
    const overdueCount = tenantPayments.filter((p) => p.status === "overdue").length
    const pendingCount = tenantPayments.filter((p) => p.status === "pending").length
    const lastPayment = tenantPayments
      .filter((p) => p.status === "paid")
      .sort((a, b) => new Date(b.paidDate || "").getTime() - new Date(a.paidDate || "").getTime())[0]

    return {
      ...tenant,
      overduePayments: overdueCount,
      pendingPayments: pendingCount,
      lastPaymentDate: lastPayment?.paidDate,
      totalPaid: tenantPayments.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0),
    }
  })
}

export function getMaintenanceWithTenantInfo() {
  return maintenanceRequests.map((maintenance) => {
    const tenant = tenants.find((t) => t.id === maintenance.tenantId)
    return {
      ...maintenance,
      tenantName: tenant ? `${tenant.firstName} ${tenant.lastName}` : "Inconnu",
      tenantEmail: tenant?.email,
      propertyTitle: tenant?.propertyTitle,
    }
  })
}

export function getPaymentsWithTenantInfo() {
  return payments.map((payment) => {
    const tenant = tenants.find((t) => t.id === payment.tenantId)
    return {
      ...payment,
      tenantName: tenant ? `${tenant.firstName} ${tenant.lastName}` : "Inconnu",
      tenantEmail: tenant?.email,
      propertyTitle: tenant?.propertyTitle,
    }
  })
}

export function getPropertiesWithTenantInfo() {
  return properties.map((property) => {
    const tenant = tenants.find((t) => t.propertyId === property.id)
    return {
      ...property,
      tenant: tenant
        ? {
            name: `${tenant.firstName} ${tenant.lastName}`,
            email: tenant.email,
            phone: tenant.phone,
            leaseEnd: tenant.leaseEnd,
            status: tenant.status,
          }
        : null,
      isOccupied: !!tenant,
    }
  })
}
