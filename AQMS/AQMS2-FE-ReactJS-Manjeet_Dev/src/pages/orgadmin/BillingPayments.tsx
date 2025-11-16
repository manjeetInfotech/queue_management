import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Download, Zap } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function OrgAdminBillingPayments() {
  const invoiceHistory = [
    { no: 1, plan: "BAS", type: "Annually", amount: "$199", issueDate: "19/June/2025", expireOn: "19/June/2026", paymentMethod: "Online", status: "Paid" },
    { no: 2, plan: "ENT", type: "Monthly", amount: "$79", issueDate: "2/May/2025", expireOn: "3/June/2025", paymentMethod: "Online", status: "Failed" },
    { no: 3, plan: "PRO", type: "Monthly", amount: "$79", issueDate: "2/May/2025", expireOn: "3/June/2025", paymentMethod: "Online", status: "Overdue" },
    { no: 4, plan: "ENT", type: "Monthly", amount: "$29", issueDate: "10/April/2025", expireOn: "2/May/2025", paymentMethod: "Online", status: "Refunded" },
    { no: 5, plan: "PRO", type: "Monthly", amount: "$29", issueDate: "10/April/2025", expireOn: "2/May/2025", paymentMethod: "Online", status: "Failed" },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Plan & Billing</h1>

      {/* Current Subscription */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Current Subscription</div>
                <div className="text-xl font-bold">Enterprise Plan</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Price</div>
              <div className="text-2xl font-bold">$199/year</div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Next Renewal</span>
              <span className="text-sm font-medium text-red-500">March 15, 2025</span>
              <span className="text-sm text-muted-foreground">( in 15 days )</span>
              <Button variant="link" className="text-green-500 p-0 h-auto">
                Renew Now →
              </Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="text-red-500 border-red-500 hover:bg-red-50">
                Cancel Plan
              </Button>
              <Button className="bg-green-500 hover:bg-green-600">
                Buy / Upgrade Plan
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Invoice History */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Invoice History</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                From
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                To
              </Button>
              <Select defaultValue="all">
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Filter By Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Filter By Status</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Filter By Plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Filter By Plan</SelectItem>
                  <SelectItem value="bas">BAS</SelectItem>
                  <SelectItem value="ent">ENT</SelectItem>
                  <SelectItem value="pro">PRO</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No.</TableHead>
                <TableHead>Plan Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Expire On</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoiceHistory.map((invoice) => (
                <TableRow key={invoice.no}>
                  <TableCell>{invoice.no}</TableCell>
                  <TableCell>
                    <Badge 
                      className={
                        invoice.plan === "BAS" ? "bg-blue-500" :
                        invoice.plan === "ENT" ? "bg-orange-500" :
                        "bg-blue-400"
                      }
                    >
                      {invoice.plan}
                    </Badge>
                  </TableCell>
                  <TableCell>{invoice.type}</TableCell>
                  <TableCell className="font-medium">{invoice.amount}</TableCell>
                  <TableCell>{invoice.issueDate}</TableCell>
                  <TableCell>{invoice.expireOn}</TableCell>
                  <TableCell>{invoice.paymentMethod}</TableCell>
                  <TableCell>
                    <Badge 
                      className={
                        invoice.status === "Paid" ? "bg-green-500 hover:bg-green-600" :
                        invoice.status === "Failed" ? "bg-red-500 hover:bg-red-600" :
                        invoice.status === "Overdue" ? "bg-yellow-500 hover:bg-yellow-600" :
                        "bg-blue-500 hover:bg-blue-600"
                      }
                    >
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                      <Download className="w-4 h-4 text-blue-500" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2">
              <span className="text-sm">Records</span>
              <Select defaultValue="4">
                <SelectTrigger className="w-[70px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="4">4</SelectItem>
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
    </div>
  );
}
