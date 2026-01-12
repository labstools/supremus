import { ReactNode } from "react";

interface AppShellProps {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

export function AppShell({ header, footer, children }: AppShellProps) {
  return (
    <div
      className="
        fixed inset-0 
        flex flex-col 
        bg-white 
        overflow-hidden
      "
    >
      {/* Header fixo */}
      {header && (
        <div className="shrink-0 border-b bg-white z-10">
          {header}
        </div>
      )}

      {/* Conteúdo que rola */}
      <main
        className="
          flex-1 
          overflow-y-auto 
          overscroll-contain 
          bg-gray-50
        "
      >
        {children}
      </main>

      {/* Footer fixo */}
      {footer && (
        <div
          className="
            shrink-0 
            bg-white 
            border-t 
            z-10
            pb-[env(safe-area-inset-bottom)]
          "
        >
          {footer}
        </div>
      )}
    </div>
  );
}
