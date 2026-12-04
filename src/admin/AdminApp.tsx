import {useState} from 'react';
import {AdminDashboardShell} from './AdminDashboardShell';
import {AdminEntryScreen} from './AdminEntryScreen';

const ADMIN_SESSION_KEY = 'spiced-spoon-admin-session';

interface AdminAppProps {
  onExitToPublic: () => void;
  onPreviewSite: () => void;
}

export function AdminApp({onExitToPublic, onPreviewSite}: AdminAppProps) {
  const [operatorName, setOperatorName] = useState<string | null>(() => {
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_KEY);
    } catch {
      return null;
    }
  });

  const handleEnterStudio = (name: string) => {
    setOperatorName(name);
    try {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, name);
    } catch {
      // Ignore sessionStorage restrictions
    }
  };

  if (!operatorName) {
    return (
      <AdminEntryScreen
        onEnterStudio={handleEnterStudio}
        onReturnPublic={onExitToPublic}
      />
    );
  }

  return (
    <AdminDashboardShell
      operatorName={operatorName}
      onExitToPublic={onExitToPublic}
      onPreviewSite={onPreviewSite}
    />
  );
}
