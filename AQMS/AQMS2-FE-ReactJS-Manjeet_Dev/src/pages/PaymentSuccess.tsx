import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PaymentSuccess() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const paymentId = searchParams.get("paymentId");
  const token = searchParams.get("token");
  const payerId = searchParams.get("PayerID");

  useEffect(() => {
    // Log payment success details
    console.log("Payment Success Details:", {
      paymentId,
      token,
      payerId
    });

    // You can make an API call here to verify payment on backend
    // verifyPayment({ paymentId, token, payerId });
  }, [paymentId, token, payerId]);

  const handleContinue = () => {
    navigate("/app/organizations");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 p-6">
      <Card className="max-w-2xl w-full shadow-2xl">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-success">Payment Successful!</CardTitle>
          <CardDescription className="text-lg mt-2">
            Your subscription has been activated successfully
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="bg-muted p-6 rounded-lg space-y-3">
            <h3 className="font-semibold text-lg">Payment Details</h3>
            
            {paymentId && (
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-muted-foreground">Payment ID:</span>
                <span className="font-mono text-sm">{paymentId}</span>
              </div>
            )}
            
            {token && (
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-muted-foreground">Token:</span>
                <span className="font-mono text-sm">{token}</span>
              </div>
            )}
            
            {payerId && (
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Payer ID:</span>
                <span className="font-mono text-sm">{payerId}</span>
              </div>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>What's next?</strong> Your organization is now active with the selected subscription plan. 
              You can start managing your queues, branches, and staff members.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button 
              onClick={handleContinue}
              className="flex-1"
              size="lg"
            >
              Go to Organizations
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
