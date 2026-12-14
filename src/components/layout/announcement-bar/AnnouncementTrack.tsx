import type { AnnouncementTrackProps } from "@/types/components/layout/navigation";

// One copy of the messages. The second copy only makes the loop seamless, so it is hidden from screen readers.
export function AnnouncementTrack({ messages, copy }: AnnouncementTrackProps) {
  return (
    <ul aria-hidden={copy || undefined} className="flex shrink-0">
      {messages.map((message) => (
        <li key={message} className="px-8 whitespace-nowrap">
          {message}
        </li>
      ))}
    </ul>
  );
}
