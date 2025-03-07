declare module 'react-file-viewer' {
    import * as React from 'react';
  
    interface ReactFileViewerProps {
      fileType: string;
      filePath: string;
      errorComponent?: React.ReactNode;
      unsupportedComponent?: React.ReactNode;
      onError?: (e: Error) => void;
    }
  
    const ReactFileViewer: React.FC<ReactFileViewerProps>;
  
    export default ReactFileViewer;
  }