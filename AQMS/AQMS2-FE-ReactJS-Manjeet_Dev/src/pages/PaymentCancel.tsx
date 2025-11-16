import { useNavigate } from "react-router-dom";
import { XCircle, ArrowLeft, RotateCcw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PaymentCancel() {
  const navigate = useNavigate();

  const handleRetry = () => {
    navigate("/app/organizations/add");
  };

  const handleGoBack = () => {
    navigate("/app/organizations");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 p-6">
      <Card className="max-w-2xl w-full shadow-2xl">
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-destructive rounded-full flex items-center justify-center">
              <XCircle className="w-12 h-12 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-destructive">Payment Cancelled</CardTitle>
          <CardDescription className="text-lg mt-2">
            Your payment was cancelled and no charges were made
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="bg-muted p-6 rounded-lg">
            <h3 className="font-semibold text-lg mb-3">What happened?</h3>
            <p className="text-muted-foreground">
              The payment process was cancelled. This could be because:
            </p>
            <ul className="list-disc list-inside mt-3 space-y-2 text-muted-foreground">
              <li>You clicked the cancel button during payment</li>
              <li>You closed the PayPal window</li>
              <li>The payment session expired</li>
            </ul>
          </div>

          <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
            <p className="text-sm text-orange-800">
              <strong>Note:</strong> Your organization has been created but the subscription is not yet active. 
              You'll need to complete the payment to activate your subscription.
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button 
              onClick={handleGoBack}
              variant="outline"
              className="flex-1"
              size="lg"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Organizations
            </Button>
            <Button 
              onClick={handleRetry}
              className="flex-1"
              size="lg"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
