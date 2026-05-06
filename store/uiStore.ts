import { create } from 'zustand'

interface UIStore {
  isSidebarOpen: boolean
  isModalOpen: boolean
  modalContent: React.ReactNode | null
  toast: { message: string; type: string } | null
  setSidebarOpen: (isOpen: boolean) => void
  setModalOpen: (isOpen: boolean, content?: React.ReactNode) => void
  setToast: (toast: { message: string; type: string } | null) => void
}

export const useUIStore = create<UIStore>((set) => ({
  isSidebarOpen: false,
  isModalOpen: false,
  modalContent: null,
  toast: null,
  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
  setModalOpen: (isOpen, content = null) =>
    set({ isModalOpen: isOpen, modalContent: content }),
  setToast: (toast) => set({ toast }),
}))