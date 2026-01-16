import { useState } from "react";

interface ModalStateProps {
  isOpen: boolean;
  data: null | object;
}
const useModal = () => {
  const [modalState, setModalState] = useState<ModalStateProps>({
    isOpen: false,
    data: null,
  });

  const toggleModal = ({ isOpen = false, data = null }: ModalStateProps) => {
    setModalState({ isOpen, data });
  };

  return {
    modalState,
    toggleModal: (payload: ModalStateProps) =>
      toggleModal(payload ? payload : { isOpen: false, data: null }),
  };
};

export default useModal;
