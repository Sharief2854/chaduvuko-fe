// components/student/OnlineCompiler.jsx
import { useRef } from "react";
import { Box } from "@mui/material";

const OnlineCompiler = () => {
    const iframeRef = useRef(null);

    return (
        <Box
            sx={{
                width: "100%",
                height: "100%",
                minHeight: "600px",
                position: "relative",
                borderRadius: 2,
                overflow: "hidden",
                border: 1,
                borderColor: "divider",
                bgcolor: "background.paper",
            }}
        >
            <iframe
                ref={iframeRef}
                src="https://onecompiler.com/embed"
                style={{
                    width: "100%",
                    height: "100%",
                    minHeight: "600px",
                    border: "none",
                    display: "block",
                }}
                title="Online Compiler"
                allow="accelerometer; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; xr-spatial-tracking"
                sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
            />
        </Box>
    );
};

export default OnlineCompiler;