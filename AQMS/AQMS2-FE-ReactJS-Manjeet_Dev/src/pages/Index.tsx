import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ListChecks, Building, Users, BarChart3 } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-info/5">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-hover rounded-2xl flex items-center justify-center">
              <ListChecks className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-info bg-clip-text text-transparent">
            AQMS
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Advanced Queue Management System for Banking Services
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/login">
              <Button size="lg" className="bg-gradient-to-r from-primary to-primary-hover hover:shadow-lg transition-all">
                Sign In / Register
              </Button>
            </Link>
            <Link to="/app/dashboard">
              <Button size="lg" variant="outline">
                Demo Dashboard
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6 rounded-lg border bg-card">
            <Building className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Multi-Branch Support</h3>
            <p className="text-muted-foreground">Manage multiple bank branches with centralized control</p>
          </div>
          <div className="text-center p-6 rounded-lg border bg-card">
            <Users className="w-12 h-12 text-success mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Banking Services</h3>
            <p className="text-muted-foreground">Handle deposits, withdrawals, loans, and account services</p>
          </div>
          <div className="text-center p-6 rounded-lg border bg-card">
            <BarChart3 className="w-12 h-12 text-info mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Performance Analytics</h3>
            <p className="text-muted-foreground">Track teller efficiency and customer satisfaction</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
