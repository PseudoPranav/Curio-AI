import aiAvatarImg from "@assets/generated_images/AI_assistant_avatar_gradient_4a2f9ab1.png";

type AIMessageProps = {
  message: string;
  isUser?: boolean;
};

export function AIMessage({ message, isUser = false }: AIMessageProps) {
  if (isUser) {
    return (
      <div className="flex justify-end mb-4" data-testid="message-user">
        <div className="max-w-[80%] bg-primary text-primary-foreground rounded-xl px-6 py-3">
          <p className="text-sm leading-relaxed">{message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 mb-4" data-testid="message-ai">
      <div className="flex-shrink-0">
        <img
          src={aiAvatarImg}
          alt="AI Assistant"
          className="w-10 h-10 rounded-full"
        />
      </div>
      <div className="max-w-[80%] bg-muted rounded-xl px-6 py-3">
        <p className="text-sm leading-relaxed text-foreground">{message}</p>
      </div>
    </div>
  );
}
