import { useState } from "react";
import { Star, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface VisitorFeedback {
  customerName: string;
  branch: string;
  services: string;
  rating: number;
  dateTime: string;
  feedback: string;
}

const mockVisitorFeedbacks: VisitorFeedback[] = [
  {
    customerName: "Dominic Mitchell",
    branch: "South Branch",
    services: "Bill Payment",
    rating: 4.3,
    dateTime: "15-01-2025 14:30",
    feedback: "Praesent ornare eburna sit halisi. Oque magnam disisces lobortis arcu ultiples odit vulputatue."
  },
  {
    customerName: "Dominic Mitchell",
    branch: "South Branch",
    services: "Cash Withdraw",
    rating: 4.3,
    dateTime: "15-01-2025 14:30",
    feedback: "Praesent ornare eburna sit halisi. Oque magnam disisces lobortis arcu ultiples odit vulputatue."
  },
  {
    customerName: "Dominic Mitchell",
    branch: "South Branch",
    services: "Loan",
    rating: 4.3,
    dateTime: "15-01-2025 14:30",
    feedback: "Praesent ornare eburna sit halisi. Oque magnam disisces lobortis arcu ultiples odit vulputatue."
  },
  {
    customerName: "Dominic Mitchell",
    branch: "South Branch",
    services: "Cash Withdraw",
    rating: 4.3,
    dateTime: "15-01-2025 14:30",
    feedback: "Praesent ornare eburna sit halisi. Oque magnam disisces lobortis arcu ultiples odit vulputatue."
  }
];


const ratingDistribution = [
  { stars: 5, percentage: 62, label: "5 star" },
  { stars: 4, percentage: 44, label: "4 star" },
  { stars: 3, percentage: 6, label: "3 star" },
  { stars: 2, percentage: 2, label: "2 star" },
  { stars: 1, percentage: 65, label: "1 star" }
];

const customerReviewData = [
  { name: "Good", value: 40, stars: 3, color: "hsl(220, 80%, 60%)" },
  { name: "Excellent", value: 20, stars: 5, color: "hsl(30, 90%, 60%)" },
  { name: "Average", value: 30, stars: 4, color: "hsl(220, 70%, 50%)" },
  { name: "Poor", value: 5, stars: 2, color: "hsl(260, 50%, 70%)" },
  { name: "Bad", value: 5, stars: 1, color: "hsl(200, 70%, 50%)" }
];

export default function CustomerInsights() {
  const [currentPage, setCurrentPage] = useState(1);
  const globalRating = 4.3;

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= Math.floor(rating)
                ? "fill-yellow-400 text-yellow-400"
                : star - 0.5 <= rating
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };


  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Customer Insights</h1>
        <Button variant="secondary">
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Global Rating Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Global Rating</span>
              <div className="flex items-center gap-2">
                {renderStars(globalRating)}
                <span className="text-lg font-semibold">{globalRating} out of 5</span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {ratingDistribution.map((item) => (
                <div key={item.stars} className="flex items-center gap-4">
                  <div className="flex items-center gap-1 w-16">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  <div className="flex-1 h-6 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium w-12 text-right">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Customer Review Chart */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Customer Review</CardTitle>
              <div className="flex gap-1">
                <Button variant="outline" size="sm" className="h-7 px-2 text-xs">1D</Button>
                <Button variant="outline" size="sm" className="h-7 px-2 text-xs">1M</Button>
                <Button variant="outline" size="sm" className="h-7 px-2 text-xs">1Y</Button>
                <Button variant="outline" size="sm" className="h-7 px-2 text-xs">Max</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={customerReviewData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {customerReviewData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {customerReviewData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                      <span className="text-xs">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-muted-foreground">{item.stars} star</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feedback List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Feedback List</CardTitle>
            <Select defaultValue="branch">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter By Branch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="branch">Filter By Branch</SelectItem>
                <SelectItem value="south">South Branch</SelectItem>
                <SelectItem value="north">North Branch</SelectItem>
                <SelectItem value="east">East Branch</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer Name</TableHead>
                  <TableHead>Services & Counter</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Feedback</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Lawrence Runte</TableCell>
                  <TableCell>
                    <div>General Consultation</div>
                    <div className="text-xs text-muted-foreground">A23</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>4.3</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">15-01-2025 14:30</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-md">
                    Possimus omnis doloribus aut natus. Quae magnam dolores dolorem animi volupt edit voluptates. Impedit rerum explicabo magni placeat.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Sylvia Kuhlman</TableCell>
                  <TableCell>
                    <div>24/7 Emergency</div>
                    <div className="text-xs text-muted-foreground">B43</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>4.3</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">15-01-2025 14:30</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-md">
                    Architecto in fuga nulla qui doloremque et earum quia repudiandae. Nulla et occaecati harum corporis in.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Gregory Witting</TableCell>
                  <TableCell>
                    <div>Pathology</div>
                    <div className="text-xs text-muted-foreground">C76</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>4.3</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">15-01-2025 14:30</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-md">
                    Quasi dolor nobis dolore alias est similique. Quis vel debitis provident. Illum eos aut. Adipisci ullam veniam est eveniet.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Dominic Mitchell</TableCell>
                  <TableCell>
                    <div>Operation Theatre</div>
                    <div className="text-xs text-muted-foreground">B876</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>4.3</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">15-01-2025 14:30</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-md">
                    Numquam aut accusamus soluta. Sunt ipsum odio quis qui officia nihil. Nihil voluptatem repellendus quia rem fugiat. Mollitia blanditiis libero distinctio nulla.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Dominic Mitchell</TableCell>
                  <TableCell>
                    <div>General Consultation</div>
                    <div className="text-xs text-muted-foreground">G543</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>4.3</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">15-01-2025 14:30</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-md">
                    Numquam aut accusamus soluta. Sunt ipsum odio quis qui officia nihil. Nihil voluptatem repellendus quia rem fugiat. Mollitia blanditiis libero distinctio nulla.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Dominic Mitchell</TableCell>
                  <TableCell>
                    <div>General Consultation</div>
                    <div className="text-xs text-muted-foreground">Y986</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>4.3</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">15-01-2025 14:30</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-md">
                    Numquam aut accusamus soluta. Sunt ipsum odio quis qui officia nihil. Nihil voluptatem repellendus quia rem fugiat. Mollitia blanditiis libero distinctio nulla.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Dominic Mitchell</TableCell>
                  <TableCell>
                    <div>24/7 Emergency</div>
                    <div className="text-xs text-muted-foreground">U759</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>4.3</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">15-01-2025 14:30</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-md">
                    Numquam aut accusamus soluta. Sunt ipsum odio quis qui officia nihil. Nihil voluptatem repellendus quia rem fugiat. Mollitia blanditiis libero distinctio nulla.
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Dominic Mitchell</TableCell>
                  <TableCell>
                    <div>Operation Theatre</div>
                    <div className="text-xs text-muted-foreground">S653</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>4.2</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">15-01-2025 14:30</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-md">
                    Numquam aut accusamus soluta. Sunt ipsum odio quis qui officia nihil. Nihil voluptatem repellendus quia rem fugiat. Mollitia blanditiis libero distinctio nulla.
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Records</span>
              <Select defaultValue="8">
                <SelectTrigger className="w-16 h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="8">8</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-muted-foreground">of 10</span>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={currentPage === 1}
              >
                «
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={currentPage === 1}
              >
                ‹
              </Button>
              <Button
                variant="default"
                size="icon"
                className="h-8 w-8"
              >
                1
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8">
                2
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8">
                3
              </Button>
              <span className="px-2">...</span>
              <Button variant="outline" size="icon" className="h-8 w-8">
                10
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8">
                ›
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8">
                »
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
