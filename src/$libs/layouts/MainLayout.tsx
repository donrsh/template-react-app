import { Box } from "@mui/material";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";

export type MainLayoutProps = {
  left?: React.ReactNode;
  main: React.ReactNode;
  right?: React.ReactNode;
};

const Sub = {
  PanelResizeHandle: ({ className }: { className?: string }) => {
    return (
      <PanelResizeHandle
        className={`group w-[6px] bg-transparent hover:bg-blue-500 flex justify-center transition-all duration-300 border-gray-200 ${className}`}
      />
    );
  },

  Wrapper: ({ children }: { children: React.ReactNode }) => {
    return (
      <Box height="100%" width="100%" position="relative" overflow="auto">
        {children}
      </Box>
    );
  },
};

const MainLayout = ({ left, main, right }: MainLayoutProps) => {
  return (
    <Box height="100vh" width="100vw">
      <PanelGroup autoSaveId="main-layout" direction="horizontal">
        {left && (
          <>
            <Panel defaultSize={25} id="main-layout-left">
              <Sub.Wrapper>{left}</Sub.Wrapper>
            </Panel>
            <Sub.PanelResizeHandle className="border-l-1" />
          </>
        )}
        <Panel id="main-layout-main">
          <Sub.Wrapper>{main}</Sub.Wrapper>
        </Panel>
        {right && (
          <>
            <Sub.PanelResizeHandle className="border-r-1" />
            <Panel defaultSize={25} id="main-layout-right">
              <Sub.Wrapper>{right}</Sub.Wrapper>
            </Panel>
          </>
        )}
      </PanelGroup>
    </Box>
  );
};

export default MainLayout;
