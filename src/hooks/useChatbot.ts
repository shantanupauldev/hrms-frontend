import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { sendChatbotMessage } from "@/serverActions/chatbotAction";

export const useChatbotQuery = () => {
  const sendMessage = useServerFn(sendChatbotMessage);

  return useMutation({
    mutationFn: (message: string) => sendMessage({ data: { message } }),
  });
};
