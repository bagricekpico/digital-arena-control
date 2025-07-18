import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Shield, QrCode, Key, Check } from "lucide-react";

interface TwoFactorSetupProps {
  onComplete: () => void;
  onCancel: () => void;
}

const TwoFactorSetup = ({ onComplete, onCancel }: TwoFactorSetupProps) => {
  const [step, setStep] = useState<'setup' | 'verify'>('setup');
  const [verificationCode, setVerificationCode] = useState("");
  const [qrSecret] = useState("JBSWY3DPEHPK3PXP"); // Demo secret
  const { toast } = useToast();

  const handleVerify = () => {
    if (verificationCode === "123456") {
      localStorage.setItem("2faEnabled", "true");
      toast({
        title: "2FA Enabled",
        description: "Two-factor authentication has been successfully enabled.",
      });
      onComplete();
    } else {
      toast({
        title: "Invalid code",
        description: "Please check your authenticator app and try again.",
        variant: "destructive",
      });
    }
  };

  const disable2FA = () => {
    localStorage.removeItem("2faEnabled");
    toast({
      title: "2FA Disabled",
      description: "Two-factor authentication has been disabled.",
    });
    onComplete();
  };

  const is2FAEnabled = localStorage.getItem("2faEnabled") === "true";

  if (is2FAEnabled) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-success" />
            Two-Factor Authentication
          </CardTitle>
          <CardDescription>
            2FA is currently enabled for your account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2 p-3 bg-success/10 rounded-lg">
            <Check className="w-4 h-4 text-success" />
            <span className="text-sm">Your account is protected with 2FA</span>
          </div>
          <Button variant="destructive" onClick={disable2FA}>
            Disable 2FA
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Two-Factor Authentication
        </CardTitle>
        <CardDescription>
          Add an extra layer of security to your account
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {step === 'setup' && (
          <>
            <div className="text-center space-y-4">
              <div className="w-32 h-32 mx-auto bg-muted rounded-lg flex items-center justify-center">
                <QrCode className="w-16 h-16 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Scan this QR code with your authenticator app
                </p>
                <p className="text-xs font-mono bg-muted p-2 rounded">
                  Manual setup key: {qrSecret}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setStep('verify')} className="flex-1">
                Continue
              </Button>
              <Button variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            </div>
          </>
        )}

        {step === 'verify' && (
          <>
            <div className="space-y-2">
              <Label htmlFor="verification-code">Verification Code</Label>
              <Input
                id="verification-code"
                placeholder="Enter 6-digit code"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                maxLength={6}
              />
              <p className="text-xs text-muted-foreground">
                Demo code: 123456
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleVerify} className="flex-1">
                <Key className="w-4 h-4 mr-2" />
                Verify & Enable
              </Button>
              <Button variant="outline" onClick={() => setStep('setup')}>
                Back
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default TwoFactorSetup;