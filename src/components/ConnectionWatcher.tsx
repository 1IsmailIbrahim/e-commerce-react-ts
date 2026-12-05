import { useToast } from "@chakra-ui/react";
import { useEffect } from "react";

// small heads-up when the browser goes offline
const ConnectionWatcher = () => {
  const toast = useToast();
  useEffect(() => {
    const off = () => toast({ id: "offline", title: "You're offline", description: "Changes will sync when you're back.", status: "warning", duration: null, isClosable: true, position: "bottom-right" });
    const on = () => {
      toast.close("offline");
      toast({ title: "Back online", status: "success", duration: 2500, position: "bottom-right" });
    };
    window.addEventListener("offline", off);
    window.addEventListener("online", on);
    return () => {
      window.removeEventListener("offline", off);
      window.removeEventListener("online", on);
    };
  }, [toast]);
  return null;
};

export default ConnectionWatcher;
