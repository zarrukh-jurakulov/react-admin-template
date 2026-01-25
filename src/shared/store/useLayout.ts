import { create } from "zustand";

interface ILayout {
    isSidebarOpen: boolean;
    setIsSidebarOpen: (value: boolean) => void;
}

const useLayoutStore = create<ILayout>((set) => ({
    isSidebarOpen: false,
    setIsSidebarOpen: (isOpen: boolean) => set({ isSidebarOpen: isOpen }),
}));

export default useLayoutStore;
