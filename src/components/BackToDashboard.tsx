import { Button } from "@/components/ui/button";
import { useAppNavigation } from "@/hooks/use-app-navigation";

interface BackToDashboardProps {
  className?: string;
}

const BackToDashboard = ({ className }: BackToDashboardProps) => {
  const { goToDashboard } = useAppNavigation();

  return (
    <Button variant="outline" className={className} onClick={goToDashboard}>
      ← חזור לדשבורד
    </Button>
  );
};

export default BackToDashboard;
