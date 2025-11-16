import { useState } from "react";
import {
  DollarSign,
  CreditCard,
  Users,
  Download,
  Plus,
  Calendar,
  Mail,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  ArrowLeft,
  Send,
  Check,
  MapPin,
  User,
  CreditCard as CreditCardIcon,
  Zap
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock data for billing & payments
const billingData = [
  {
    id: 1,
    orgName: "Kris - Langosh",
    orgCode: "ORG010",
    logo: "🏢",
    plan: "BAS",
    paidAmount: 558.00,
    email: "kris@example.com",
    issueDate: "15-Aug-2025",
    nextBillingDate: "15-Sep-2025",
    planStatus: "Active",
    invoiceId: "#VLI10676690",
    companyEmail: "First National Bank",
    contactNo: "N.(xxcki)@gmail.com",
    website: "https://elicia.info",
    contactPerson: "555-213-3689",
    billingFullName: "Miss Freddie Powlowski",
    billingAddress: "548-425-8509",
    billingContact: "(312)345-2690",
    billingGSTIN: "27ABCDE7394J",
    shippingFullName: "Miss Freddie Powlowski",
    shippingAddress: "548-425-8509",
    shippingContact: "(312)345-2690",
    shippingGSTIN: "27ABCDE7394J",
    renewalDate: "15-Aug-2025",
    subscriptionPlan: "Basic - $250/monthly",
    monthlyAmount: "$23.45",
    nextBilling: "15-Sep-2025",
    note: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Curabitur id est id sed mi..."
  },
  {
    id: 2,
    orgName: "Lindsey - Kuhlman",
    orgCode: "ORG011",
    logo: "🏢",
    plan: "ENT",
    paidAmount: 1200.00,
    email: "lindsey@example.com",
    issueDate: "01-Jul-2025",
    nextBillingDate: "01-Aug-2025",
    planStatus: "Trial",
    invoiceId: "#VLI10676691",
    companyEmail: "Global Tech Solutions",
    contactNo: "N.(xxcki)@gmail.com",
    website: "https://lindseytech.com",
    contactPerson: "555-213-3690",
    billingFullName: "Mr. John Doe",
    billingAddress: "123-456-7890",
    billingContact: "(312)345-2691",
    billingGSTIN: "27ABCDE7394K",
    shippingFullName: "Mr. John Doe",
    shippingAddress: "123-456-7890",
    shippingContact: "(312)345-2691",
    shippingGSTIN: "27ABCDE7394K",
    renewalDate: "01-Jul-2025",
    subscriptionPlan: "Enterprise - $1200/monthly",
    monthlyAmount: "$1200.00",
    nextBilling: "01-Aug-2025",
    note: "Trial period active. Please upgrade before expiry."
  },
  {
    id: 3,
    orgName: "Mason - Smith",
    orgCode: "ORG012",
    logo: "🏢",
    plan: "PRO",
    paidAmount: 589.00,
    email: "mason@example.com",
    issueDate: "20-Jun-2025",
    nextBillingDate: "20-Jul-2025",
    planStatus: "Overdue",
    invoiceId: "#VLI10676692",
    companyEmail: "Mason Corp",
    contactNo: "N.(xxcki)@gmail.com",
    website: "https://masoncorp.com",
    contactPerson: "555-213-3691",
    billingFullName: "Ms. Jane Smith",
    billingAddress: "789-123-4567",
    billingContact: "(312)345-2692",
    billingGSTIN: "27ABCDE7394L",
    shippingFullName: "Ms. Jane Smith",
    shippingAddress: "789-123-4567",
    shippingContact: "(312)345-2692",
    shippingGSTIN: "27ABCDE7394L",
    renewalDate: "20-Jun-2025",
    subscriptionPlan: "Pro - $589/monthly",
    monthlyAmount: "$589.00",
    nextBilling: "20-Jul-2025",
    note: "Payment overdue. Please update payment method."
  },
  {
    id: 4,
    orgName: "Olivia - Johnson",
    orgCode: "ORG013",
    logo: "🏢",
    plan: "BAS",
    paidAmount: 235.00,
    email: "olivia@example.com",
    issueDate: "10-May-2025",
    nextBillingDate: "10-Jun-2025",
    planStatus: "Suspended",
    invoiceId: "#VLI10676693",
    companyEmail: "Olivia Enterprises",
    contactNo: "N.(xxcki)@gmail.com",
    website: "https://oliviaent.com",
    contactPerson: "555-213-3692",
    billingFullName: "Mr. Mark Johnson",
    billingAddress: "456-789-1234",
    billingContact: "(312)345-2693",
    billingGSTIN: "27ABCDE7394M",
    shippingFullName: "Mr. Mark Johnson",
    shippingAddress: "456-789-1234",
    shippingContact: "(312)345-2693",
    shippingGSTIN: "27ABCDE7394M",
    renewalDate: "10-May-2025",
    subscriptionPlan: "Basic - $235/monthly",
    monthlyAmount: "$235.00",
    nextBilling: "10-Jun-2025",
    note: "Account suspended due to non-payment."
  },
  {
    id: 5,
    orgName: "Ethan - Williams",
    orgCode: "ORG014",
    logo: "🏢",
    plan: "PRO",
    paidAmount: 589.00,
    email: "ethan@example.com",
    issueDate: "05-Apr-2025",
    nextBillingDate: "05-May-2025",
    planStatus: "Restore",
    invoiceId: "#VLI10676694",
    companyEmail: "Ethan Tech",
    contactNo: "N.(xxcki)@gmail.com",
    website: "https://ethantech.com",
    contactPerson: "555-213-3693",
    billingFullName: "Ms. Emily Williams",
    billingAddress: "321-654-9870",
    billingContact: "(312)345-2694",
    billingGSTIN: "27ABCDE7394N",
    shippingFullName: "Ms. Emily Williams",
    shippingAddress: "321-654-9870",
    shippingContact: "(312)345-2694",
    shippingGSTIN: "27ABCDE7394N",
    renewalDate: "05-Apr-2025",
    subscriptionPlan: "Pro - $589/monthly",
    monthlyAmount: "$589.00",
    nextBilling: "05-May-2025",
    note: "Account restored after payment."
  },
];

const subscriptionHistory = [
  { id: "SRT-10001", txnId: "TDC-89001", plan: "ENT", purchaseDate: "10-Aug-2025", paidAmount: "$1200", status: "Active" },
  { id: "SRT-10002", txnId: "TDC-89002", plan: "PRO", purchaseDate: "10-Aug-2025", paidAmount: "$1200", status: "Monthly" },
  { id: "SRT-10003", txnId: "TDC-89003", plan: "ENT", purchaseDate: "10-Aug-2025", paidAmount: "$200", status: "Monthly" }
];

const plans = [
  {
    name: "Free",
    price: "$0/monthly",
    subscribers: "1200 active subscribers",
    description: "Starter & Business features + branding, data controls, dedicated support",
    trialPeriod: "7 days",
    features: ["50 users", "15 Branches", "Unlimited visitors"],
    buttonText: "Get Started With Free",
    buttonVariant: "outline" as const
  },
  {
    name: "Basic",
    price: "$235/monthly",
    subscribers: "789 active subscribers",
    description: "Starter & Business features + branding, data controls, dedicated support",
    trialPeriod: "7 days",
    features: ["50 users", "15 Branches", "Unlimited visitors", "Unlimited locations"],
    buttonText: "Buy Now",
    buttonVariant: "default" as const
  },
  {
    name: "Pro",
    price: "$589/monthly",
    subscribers: "987 active subscribers",
    description: "Starter & Business features + branding, data controls, dedicated support",
    trialPeriod: "7 days",
    features: ["50 users", "15 Branches", "Unlimited visitors", "Unlimited locations", "Unlimited service lines", "SMS notifications & chat"],
    buttonText: "Buy Now",
    buttonVariant: "default" as const
  },
  {
    name: "Enterprise",
    price: "$1289/monthly",
    badge: "Most Used",
    subscribers: "90 active subscribers",
    description: "Starter & Business features + branding, data controls, dedicated support",
    trialPeriod: "7 days",
    features: ["50 users", "15 Branches", "Unlimited visitors", "Unlimited locations", "Unlimited service lines", "SMS notifications & chat", "Custom branding", "API support", "Security log"],
    buttonText: "Renew",
    buttonVariant: "default" as const
  },
];

export default function SuperAdminBillingPayments() {
  const [selectedBilling, setSelectedBilling] = useState<any>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editSheetOpen, setEditSheetOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [addInvoiceOpen, setAddInvoiceOpen] = useState(false);
  const [viewInvoiceOpen, setViewInvoiceOpen] = useState(false);
  const [choosePlanOpen, setChoosePlanOpen] = useState(false);
  const [billingStep, setBillingStep] = useState<"personal" | "address">("personal");
  const [billingInfoOpen, setBillingInfoOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [planBillingType, setPlanBillingType] = useState<"monthly" | "yearly">("monthly");

  const handleView = (billing: any) => {
    setSelectedBilling(billing);
    setViewInvoiceOpen(true);
  };

  const handleEdit = (billing: any) => {
    setSelectedBilling(billing);
    setEditSheetOpen(true);
  };

  const handleDelete = (billing: any) => {
    setSelectedBilling(billing);
    setDeleteDialogOpen(true);
  };

  const handleBuyPlan = (plan: any) => {
    setSelectedPlan(plan);
    setChoosePlanOpen(false);
    setBillingStep("personal");
    setBillingInfoOpen(true);
  };

  const handlePersonalContinue = () => {
    setBillingStep("address");
  };

  const handleAddressContinue = () => {
    setBillingInfoOpen(false);
    setBillingStep("personal");
  };

  const getPlanBadgeVariant = (plan: string) => {
    switch (plan) {
      case "BAS":
        return "default";
      case "PRO":
        return "secondary";
      case "ENT":
        return "destructive";
      default:
        return "outline";
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "Active":
        return "default";
      case "Trial":
        return "secondary";
      case "Overdue":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Billing & Payments</h1>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="monthly">
            <SelectTrigger className="w-[130px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button className="bg-blue-500 hover:bg-blue-600" onClick={() => setAddInvoiceOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Invoice Creation
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Total Revenue (MRR)</p>
                <p className="text-3xl font-bold">$127K</p>
                <p className="text-sm text-green-500 mt-1">
                  <span className="inline-flex items-center">
                    <span className="mr-1">↗</span>
                    +3 this month
                  </span>
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Paid Subscription</p>
                <p className="text-3xl font-bold">5,767</p>
                <p className="text-sm text-red-500 mt-1">
                  <span className="inline-flex items-center">
                    <span className="mr-1">↘</span>
                    -7% this month
                  </span>
                </p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Overdue Payments</p>
                <p className="text-3xl font-bold">2,31</p>
                <p className="text-sm text-green-500 mt-1">
                  <span className="inline-flex items-center">
                    <span className="mr-1">↗</span>
                    +23% conversion/this month
                  </span>
                </p>
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-green-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Churn Rate</p>
                <p className="text-3xl font-bold">2.1%</p>
                <p className="text-sm text-red-500 mt-1">
                  <span className="inline-flex items-center">
                    <span className="mr-1">↘</span>
                    -2% this month
                  </span>
                </p>
              </div>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-orange-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Billing Table */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Billing & Payments</h2>
            <div className="flex gap-2">
              <div className="relative">
                <Input 
                  placeholder="Search By Org..." 
                  className="w-[250px]"
                />
              </div>
              <Button className="bg-blue-500 hover:bg-blue-600">
                Search
              </Button>
              <Button variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                From
              </Button>
              <Button variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                To
              </Button>
              <Select defaultValue="sort">
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sort">Sort By</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="amount">Amount</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Apply Filters
              </Button>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No.</TableHead>
                <TableHead>Organizations</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Paid Amount</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Next Billing Date</TableHead>
                <TableHead>Plan Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {billingData.map((billing) => (
                <TableRow key={billing.id}>
                  <TableCell>{billing.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{billing.logo}</span>
                      <div>
                        <p className="font-medium">{billing.orgName}</p>
                        <p className="text-sm text-muted-foreground">{billing.orgCode}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getPlanBadgeVariant(billing.plan) as any}>
                      {billing.plan}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">${billing.paidAmount.toFixed(2)}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                      <Mail className="w-4 h-4 text-blue-500" />
                    </Button>
                  </TableCell>
                  <TableCell>{billing.issueDate}</TableCell>
                  <TableCell>{billing.nextBillingDate}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(billing.planStatus) as any}>
                      {billing.planStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleView(billing)}>
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEdit(billing)}>
                          <Pencil className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(billing)}>
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Status Filters */}
          <div className="flex items-center gap-2 mt-4 mb-4">
            <Badge variant="default" className="bg-green-500 hover:bg-green-600 px-4 py-2">
              Active- 36 Orgs
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              Inactive - 12 Orgs
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              Suspended- 5 Orgs
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              Restore- 5 Orgs
            </Badge>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm">Records</span>
              <Select defaultValue="5">
                <SelectTrigger className="w-[70px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-sm">of 10</span>
            </div>
            <div className="flex gap-1">
              <Button variant="outline" size="icon">«</Button>
              <Button variant="outline" size="icon">‹</Button>
              <Button variant="default" size="icon" className="bg-blue-500 hover:bg-blue-600">1</Button>
              <Button variant="outline" size="icon">2</Button>
              <Button variant="outline" size="icon">3</Button>
              <Button variant="outline" size="icon">...</Button>
              <Button variant="outline" size="icon">10</Button>
              <Button variant="outline" size="icon">›</Button>
              <Button variant="outline" size="icon">»</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* View Dialog */}
      <Dialog open={viewInvoiceOpen} onOpenChange={setViewInvoiceOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
            <DialogDescription>
              {selectedBilling ? (
                <>
                  <p><strong>Organization:</strong> {selectedBilling.orgName}</p>
                  <p><strong>Invoice ID:</strong> {selectedBilling.invoiceId}</p>
                  <p><strong>Plan:</strong> {selectedBilling.plan}</p>
                  <p><strong>Paid Amount:</strong> ${selectedBilling.paidAmount.toFixed(2)}</p>
                  <p><strong>Issue Date:</strong> {selectedBilling.issueDate}</p>
                  <p><strong>Next Billing Date:</strong> {selectedBilling.nextBillingDate}</p>
                  <p><strong>Plan Status:</strong> {selectedBilling.planStatus}</p>
                  <p><strong>Note:</strong> {selectedBilling.note}</p>
                </>
              ) : (
                <p>No invoice selected.</p>
              )}
            </DialogDescription>
          </DialogHeader>
          <Button onClick={() => setViewInvoiceOpen(false)}>Close</Button>
        </DialogContent>
      </Dialog>

      {/* Edit Sheet */}
      <Sheet open={editSheetOpen} onOpenChange={setEditSheetOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit Billing</SheetTitle>
            <SheetDescription>
              Modify billing details for the selected organization.
            </SheetDescription>
          </SheetHeader>
          {selectedBilling && (
            <form className="space-y-4">
              <div>
                <Label htmlFor="orgName">Organization Name</Label>
                <Input id="orgName" defaultValue={selectedBilling.orgName} />
              </div>
              <div>
                <Label htmlFor="plan">Plan</Label>
                <Select defaultValue={selectedBilling.plan}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BAS">Basic</SelectItem>
                    <SelectItem value="PRO">Pro</SelectItem>
                    <SelectItem value="ENT">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="paidAmount">Paid Amount</Label>
                <Input id="paidAmount" type="number" defaultValue={selectedBilling.paidAmount} />
              </div>
              <div>
                <Label htmlFor="planStatus">Plan Status</Label>
                <Select defaultValue={selectedBilling.planStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Trial">Trial</SelectItem>
                    <SelectItem value="Overdue">Overdue</SelectItem>
                    <SelectItem value="Suspended">Suspended</SelectItem>
                    <SelectItem value="Restore">Restore</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setEditSheetOpen(false)}>Cancel</Button>
                <Button type="submit" onClick={(e) => { e.preventDefault(); setEditSheetOpen(false); }}>Save</Button>
              </div>
            </form>
          )}
        </SheetContent>
      </Sheet>

      {/* Delete Alert Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Billing Record</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the billing record for {selectedBilling?.orgName}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeleteDialogOpen(false)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { /* Delete logic here */ setDeleteDialogOpen(false); }}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Add Invoice Dialog */}
      <Dialog open={addInvoiceOpen} onOpenChange={setAddInvoiceOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Invoice</DialogTitle>
            <DialogDescription>
              Fill in the details to create a new invoice.
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4">
            <div>
              <Label htmlFor="orgNameNew">Organization Name</Label>
              <Input id="orgNameNew" placeholder="Organization Name" />
            </div>
            <div>
              <Label htmlFor="planNew">Plan</Label>
              <Select defaultValue="BAS">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BAS">Basic</SelectItem>
                  <SelectItem value="PRO">Pro</SelectItem>
                  <SelectItem value="ENT">Enterprise</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="amountNew">Amount</Label>
              <Input id="amountNew" type="number" placeholder="Amount" />
            </div>
            <div>
              <Label htmlFor="issueDateNew">Issue Date</Label>
              <Input id="issueDateNew" type="date" />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setAddInvoiceOpen(false)}>Cancel</Button>
              <Button type="submit" onClick={(e) => { e.preventDefault(); setAddInvoiceOpen(false); }}>Create</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
