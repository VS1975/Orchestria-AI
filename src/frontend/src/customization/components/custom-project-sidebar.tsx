import type { ReactNode } from "react";
import type { FolderType } from "@/pages/MainPage/entities";

export interface CustomProjectSidebarState {
  activeIndicatorClassName?: string;
  className?: string;
  contentClassName?: string;
  footer: ReactNode;
  footerClassName?: string;
  footerContentClassName?: string;
  footerItemClassName?: string;
  headerClassName?: string;
  headerContainerClassName?: string;
  headerRowClassName?: string;
  itemActionClassName?: string;
  itemClassName?: string;
  projects: FolderType[];
  secondaryNavigationState?: "open" | "closed";
  tools: ReactNode;
}

export function useCustomProjectSidebar(
  projects: FolderType[],
): CustomProjectSidebarState {
  return {
    projects,
    tools: null,
    footer: <span className="px-2 text-xs text-muted-foreground">Orchestria AI</span>,
  };
}

export function CustomProjectSidebarProjectLabel({
  defaultLabel,
}: {
  project: FolderType;
  defaultLabel: string;
}) {
  return <span className="block truncate">{defaultLabel}</span>;
}

export function getCustomProjectSidebarProjectTitle(
  _project: FolderType,
  defaultTitle: string,
): string {
  return defaultTitle;
}
