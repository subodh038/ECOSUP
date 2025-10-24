import { AlertTriangle, Info, CheckCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

interface AlertBannerProps {
  type: 'warning' | 'info' | 'success';
  message: string;
  className?: string;
}

export function AlertBanner({ type, message, className }: AlertBannerProps) {
  const config = {
    warning: {
      icon: AlertTriangle,
      className: 'border-warning/50 bg-warning/10 text-warning',
    },
    info: {
      icon: Info,
      className: 'border-primary/50 bg-primary/10 text-primary',
    },
    success: {
      icon: CheckCircle,
      className: 'border-success/50 bg-success/10 text-success',
    },
  };

  const { icon: Icon, className: baseClassName } = config[type];

  return (
    <Alert className={cn(baseClassName, className)}>
      <Icon className="h-4 w-4" />
      <AlertDescription className="ml-2">{message}</AlertDescription>
    </Alert>
  );
}
