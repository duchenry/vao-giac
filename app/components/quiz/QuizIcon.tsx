import type { QuizIconName } from "@/app/lib/quizTypes";

type QuizIconProps = {
  name: QuizIconName;
  className?: string;
};

export function QuizIcon({
  name,
  className = "h-5 w-5",
}: QuizIconProps) {
  function renderIcon() {
    switch (name) {
      case "moon-clock":
        return (
          <>
            <path d="M12.8 3.3a7.8 7.8 0 1 0 4.9 12.8 6.6 6.6 0 0 1-4.9-12.8Z" />
            <circle cx="16.8" cy="15.8" r="3.7" />
            <path d="M16.8 13.8v2.2l1.5.9" />
          </>
        );

      case "sleep-waves":
        return (
          <>
            <path d="M3 8.2c1.5-1.7 3-1.7 4.5 0s3 1.7 4.5 0 3-1.7 4.5 0 3 1.7 4.5 0" />
            <path d="M3 12c1.5-1.7 3-1.7 4.5 0s3 1.7 4.5 0 3-1.7 4.5 0 3 1.7 4.5 0" />
            <path d="M3 15.8c1.5-1.7 3-1.7 4.5 0s3 1.7 4.5 0 3-1.7 4.5 0 3 1.7 4.5 0" />
          </>
        );

      case "return-arrow":
        return (
          <>
            <path d="M8.3 7.2H18a3 3 0 0 1 3 3v5.2a3 3 0 0 1-3 3h-5.7" />
            <path d="m8.3 3.8-3.5 3.4 3.5 3.4" />
            <path d="M8.8 18.4H5.5" />
          </>
        );

      case "sunrise":
        return (
          <>
            <path d="M4 17h16" />
            <path d="M6.5 17a5.5 5.5 0 0 1 11 0" />
            <path d="M12 3v3" />
            <path d="m5.6 6.6 2.1 2.1" />
            <path d="m18.4 6.6-2.1 2.1" />
            <path d="M3 12h3" />
            <path d="M18 12h3" />
            <path d="M7 21h10" />
          </>
        );

      case "battery":
        return (
          <>
            <rect
              x="3"
              y="6.5"
              width="16"
              height="11"
              rx="2.2"
            />
            <path d="M21 10v4" />
            <path d="M6.5 14.2v-4.4" />
            <path d="M9.5 14.2v-2.1" />
          </>
        );

      case "hourglass":
        return (
          <>
            <path d="M6 3h12" />
            <path d="M6 21h12" />
            <path d="M7 3c0 4 1.5 6.2 5 9-3.5 2.8-5 5-5 9" />
            <path d="M17 3c0 4-1.5 6.2-5 9 3.5 2.8 5 5 5 9" />
            <path d="M9.5 17h5" />
          </>
        );

      case "late-moon":
        return (
          <>
            <path d="M15.2 4.1a7.7 7.7 0 1 0 4.7 11.6 6.4 6.4 0 0 1-4.7-11.6Z" />
            <path d="m17.8 4.3.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5.5-1.3Z" />
          </>
        );

      case "brain":
        return (
          <>
            <path d="M9.5 5.2A3 3 0 0 0 4.8 8a3.2 3.2 0 0 0 .5 6 3.3 3.3 0 0 0 4.2 4.8Z" />
            <path d="M14.5 5.2A3 3 0 0 1 19.2 8a3.2 3.2 0 0 1-.5 6 3.3 3.3 0 0 1-4.2 4.8Z" />
            <path d="M12 4.8v14.4" />
            <path d="M7.1 9.2c1.2 0 2.1.8 2.1 2" />
            <path d="M16.9 9.2c-1.2 0-2.1.8-2.1 2" />
            <path d="M7.5 15.3c1-.1 1.8.4 2.2 1.2" />
            <path d="M16.5 15.3c-1-.1-1.8.4-2.2 1.2" />
          </>
        );

      case "thought":
        return (
          <>
            <path d="M7.2 17.2a6.8 6.8 0 1 1 3.1 1.4L6 21l1.2-3.8Z" />
            <circle
              cx="9"
              cy="11.8"
              r=".7"
              fill="currentColor"
              stroke="none"
            />
            <circle
              cx="12"
              cy="11.8"
              r=".7"
              fill="currentColor"
              stroke="none"
            />
            <circle
              cx="15"
              cy="11.8"
              r=".7"
              fill="currentColor"
              stroke="none"
            />
          </>
        );

      case "body":
        return (
          <>
            <circle cx="12" cy="4.8" r="2.1" />
            <path d="M7 9.2c1.5-1 3.2-1.5 5-1.5s3.5.5 5 1.5" />
            <path d="M12 7.8v7.1" />
            <path d="m8.2 10.2-2.5 5" />
            <path d="m15.8 10.2 2.5 5" />
            <path d="m12 14.9-3.1 6" />
            <path d="m12 14.9 3.1 6" />
          </>
        );

      case "leg":
        return (
          <>
            <path d="M9 3.5c.2 4.1.7 7 1.7 9.1" />
            <path d="M10.7 12.6 9.8 18l-3 2.5" />
            <path d="M15 3.5c-.1 3.4-.5 6.2-1.3 8.3l2.1 4.4-.7 4.3" />
            <path d="M7 20.5h3.2" />
            <path d="M15.1 20.5h3" />
          </>
        );

      case "phone":
        return (
          <>
            <rect
              x="6.5"
              y="2.5"
              width="11"
              height="19"
              rx="2.4"
            />
            <path d="M9.7 5.5h4.6" />
            <path d="M10.5 18.5h3" />
          </>
        );

      case "bed":
        return (
          <>
            <path d="M3 18.5V6" />
            <path d="M21 18.5v-7a2 2 0 0 0-2-2H9v9" />
            <path d="M3 14h18" />
            <path d="M6 9.5h3" />
            <path d="M5 18.5v2" />
            <path d="M19 18.5v2" />
          </>
        );

      case "calendar":
        return (
          <>
            <rect
              x="3.5"
              y="5"
              width="17"
              height="16"
              rx="2.4"
            />
            <path d="M7.5 3v4" />
            <path d="M16.5 3v4" />
            <path d="M3.5 9h17" />
            <path d="M8 13h.01" />
            <path d="M12 13h.01" />
            <path d="M16 13h.01" />
            <path d="M8 17h.01" />
            <path d="M12 17h.01" />
          </>
        );

      case "leaf":
        return (
          <>
            <path d="M20.5 3.5C11 3.8 5.2 7.1 5.2 13.1a5.6 5.6 0 0 0 5.7 5.7c6 0 9.3-5.8 9.6-15.3Z" />
            <path d="M4 21c2.7-5.1 6.3-8.5 11.8-11" />
          </>
        );

      case "focus":
        return (
          <>
            <path d="M8 3H4a1 1 0 0 0-1 1v4" />
            <path d="M16 3h4a1 1 0 0 1 1 1v4" />
            <path d="M21 16v4a1 1 0 0 1-1 1h-4" />
            <path d="M8 21H4a1 1 0 0 1-1-1v-4" />
            <circle cx="12" cy="12" r="3.2" />
          </>
        );

      case "briefcase":
        return (
          <>
            <rect
              x="3"
              y="7"
              width="18"
              height="13"
              rx="2.3"
            />
            <path d="M8.5 7V5.2A2.2 2.2 0 0 1 10.7 3h2.6a2.2 2.2 0 0 1 2.2 2.2V7" />
            <path d="M3 11.5c5.5 2.7 12.5 2.7 18 0" />
            <path d="M10.5 13.5h3" />
          </>
        );

      case "warning":
        return (
          <>
            <path d="M10.2 4.2 2.7 18a2 2 0 0 0 1.8 3h15a2 2 0 0 0 1.8-3L13.8 4.2a2 2 0 0 0-3.6 0Z" />
            <path d="M12 9v4.5" />
            <path d="M12 17.2h.01" />
          </>
        );

      case "breathing":
        return (
          <>
            <path d="M3 8.2h5.4c2.3 0 2.3-3.4.2-3.4-1.2 0-1.9.8-2 1.5" />
            <path d="M3 12h12.8c3.1 0 3.1-4.4.4-4.4-1.5 0-2.4 1-2.5 2" />
            <path d="M3 15.8h8.4c2.5 0 2.5 3.6.2 3.6-1.3 0-2-.8-2.1-1.6" />
          </>
        );

      case "shield":
        return (
          <>
            <path d="M12 3 20 6v5.3c0 4.7-2.9 8-8 9.7-5.1-1.7-8-5-8-9.7V6l8-3Z" />
            <path d="m8.3 12 2.4 2.4 5-5" />
          </>
        );

      case "clock":
        return (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3.4 2" />
          </>
        );

      case "shuffle":
        return (
          <>
            <path d="M3 7h3.2c5.4 0 5.4 10 10.8 10h4" />
            <path d="m18 14 3 3-3 3" />
            <path d="M3 17h3.2c2.2 0 3.5-1.7 4.7-3.8" />
            <path d="M13.1 9.7C14.2 8.1 15.4 7 17 7h4" />
            <path d="m18 4 3 3-3 3" />
          </>
        );

      case "question":
        return (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M9.7 9.2a2.5 2.5 0 0 1 4.8 1c0 1.8-2.5 2.1-2.5 4" />
            <path d="M12 17.7h.01" />
          </>
        );
    }
  }

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {renderIcon()}
    </svg>
  );
}