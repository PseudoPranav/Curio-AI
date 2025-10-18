import { AIMessage } from "../AIMessage";

export default function AIMessageExample() {
  return (
    <div className="p-6 max-w-2xl">
      <AIMessage message="Hello! I'm your AI career advisor. Let's discover your perfect career path together. What are you most passionate about?" />
      <AIMessage message="I love solving complex problems and working with technology." isUser />
      <AIMessage message="That's wonderful! Problem-solving and technology are great foundations. Can you tell me more about what specific aspects of technology excite you the most?" />
    </div>
  );
}
